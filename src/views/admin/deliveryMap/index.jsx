import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Button,
  Flex,
  Select,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  IconButton,
  Input,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  Text,
  Stack,
  HStack,
  VStack,
  Badge,
} from "@chakra-ui/react";
import { ChevronDownIcon, EditIcon, DeleteIcon } from "@chakra-ui/icons";
import {
  GoogleMap,
  Marker,
  InfoWindow,
  Polygon,
  useJsApiLoader,
  DrawingManager,
} from "@react-google-maps/api";

// Old simple circular markers with black icon inside as SVGs (yellow and red)
const createSimpleMarkerSvg = (bgColor, iconSvg) => `
  <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="20" r="18" fill="${bgColor}" stroke="black" stroke-width="2"/>
    <g transform="translate(12,12)" fill="black">
      ${iconSvg}
    </g>
  </svg>
`;

// Black bike icon simplified
const bikeIconSvg = `
  <path d="M2 11 L4 7 L8 7 L10 9 L14 9 L16 11 L18 11 L18 13 L2 13 Z"/>
  <circle cx="5" cy="16" r="3"/>
  <circle cx="13" cy="16" r="3"/>
`;

// Black basket icon simplified
const basketIconSvg = `
  <rect x="2" y="7" width="16" height="10" rx="2" ry="2"/>
  <line x1="2" y1="7" x2="10" y2="3" stroke="black" stroke-width="1"/>
  <line x1="18" y1="7" x2="10" y2="3" stroke="black" stroke-width="1"/>
`;

const svgToUrl = (svg) =>
  `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

const bikeMarkerIcon = svgToUrl(createSimpleMarkerSvg("#FFD500", bikeIconSvg));
const basketMarkerIcon = svgToUrl(createSimpleMarkerSvg("#FF3B30", basketIconSvg));

const containerStyle = {
  width: "100%",
  height: "700px",
};

const centerBerlin = {
  lat: 52.52,
  lng: 13.405,
};

const drivers = [
  { id: 1, name: "Ahmed", position: { lat: 52.5208, lng: 13.405 }, zoneId: 1 },
  { id: 2, name: "Ravi", position: { lat: 52.515, lng: 13.4 }, zoneId: 2 },
  { id: 3, name: "Khalid", position: { lat: 52.52, lng: 13.41 }, zoneId: 3 },
];

const orders = [
  {
    id: 1,
    orderNumber: "ORD001",
    position: { lat: 52.518, lng: 13.407 },
    zoneId: 1,
    details: "Order details for ORD001",
  },
  {
    id: 2,
    orderNumber: "ORD002",
    position: { lat: 52.519, lng: 13.408 },
    zoneId: 2,
    details: "Order details for ORD002",
  },
  {
    id: 3,
    orderNumber: "ORD003",
    position: { lat: 52.521, lng: 13.406 },
    zoneId: 3,
    details: "Order details for ORD003",
  },
];

// Main component
export default function MapZones() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyBWDg_vC9dP0x2Nu2O8u63Tpqq3WlZiMRI", // replace this!
    libraries: ["drawing"],
  });

  const [map, setMap] = useState(null);
  const [zones, setZones] = useState([
    {
      id: 1,
      name: "Zone 1",
      color: "#FF0000",
      paths: [
        { lat: 52.522, lng: 13.39 },
        { lat: 52.52, lng: 13.42 },
        { lat: 52.515, lng: 13.42 },
        { lat: 52.515, lng: 13.39 },
      ],
    },
    {
      id: 2,
      name: "Zone 2",
      color: "#00FF00",
      paths: [
        { lat: 52.515, lng: 13.39 },
        { lat: 52.515, lng: 13.42 },
        { lat: 52.51, lng: 13.42 },
        { lat: 52.51, lng: 13.39 },
      ],
    },
    {
      id: 3,
      name: "Zone 3",
      color: "#0000FF",
      paths: [
        { lat: 52.518, lng: 13.4 },
        { lat: 52.519, lng: 13.43 },
        { lat: 52.513, lng: 13.43 },
        { lat: 52.512, lng: 13.4 },
      ],
    },
  ]);
  const [selectedZoneId, setSelectedZoneId] = useState(null);
  const [drawingMode, setDrawingMode] = useState(null);
  const [polygonPaths, setPolygonPaths] = useState([]);
  const [zoneName, setZoneName] = useState("");
  const [zoneColor, setZoneColor] = useState("#FF0000");
  const [editingZoneId, setEditingZoneId] = useState(null);
  const [infoWindowData, setInfoWindowData] = useState(null);
  const [showZoneModal, setShowZoneModal] = useState(false);

  // Fit map to all zones on load and when zones change, if no zone selected
  useEffect(() => {
    if (!map) return;

    if (!selectedZoneId) {
      const bounds = new window.google.maps.LatLngBounds();
      zones.forEach((zone) => {
        zone.paths.forEach((pos) => bounds.extend(pos));
      });
      map.fitBounds(bounds);
      // Prevent too close zoom out
      if (map.getZoom() > 12) map.setZoom(12);
    }
  }, [map, zones, selectedZoneId]);

  // When zone selected, zoom & center to that zone nicely but not too zoomed out
  useEffect(() => {
    if (!map || !selectedZoneId) return;

    const zone = zones.find((z) => z.id === selectedZoneId);
    if (!zone) return;

    const bounds = new window.google.maps.LatLngBounds();
    zone.paths.forEach((pos) => bounds.extend(pos));
    map.fitBounds(bounds);

    // Adjust zoom if too close or far
    if (map.getZoom() > 15) map.setZoom(15);
    else if (map.getZoom() < 12) map.setZoom(12);
  }, [selectedZoneId, zones, map]);

  const onPolygonComplete = (polygon) => {
    const pathArray = polygon
      .getPath()
      .getArray()
      .map((latLng) => ({ lat: latLng.lat(), lng: latLng.lng() }));
    setPolygonPaths(pathArray);
    setDrawingMode(null);
    polygon.setMap(null);

    setEditingZoneId(null);
    setZoneName("");
    setZoneColor("#FF0000");
    setShowZoneModal(true);
  };

  const saveZone = () => {
    if (!zoneName || polygonPaths.length === 0) {
      alert("Please enter zone name and draw the zone");
      return;
    }

    if (editingZoneId) {
      setZones((prev) =>
        prev.map((z) =>
          z.id === editingZoneId
            ? { ...z, name: zoneName, color: zoneColor, paths: polygonPaths }
            : z
        )
      );
    } else {
      setZones((prev) => [
        ...prev,
        { id: zones.length + 1, name: zoneName, color: zoneColor, paths: polygonPaths },
      ]);
    }
    setShowZoneModal(false);
    setPolygonPaths([]);
  };

  const deleteZone = (id) => {
    setZones((prev) => prev.filter((z) => z.id !== id));
    if (selectedZoneId === id) setSelectedZoneId(null);
  };

  const editZone = (id) => {
    const zone = zones.find((z) => z.id === id);
    if (!zone) return;
    setEditingZoneId(id);
    setZoneName(zone.name);
    setZoneColor(zone.color);
    setPolygonPaths(zone.paths);
    setShowZoneModal(true);
  };

  const filteredDrivers = selectedZoneId
    ? drivers.filter((d) => d.zoneId === selectedZoneId)
    : drivers;
  const filteredOrders = selectedZoneId
    ? orders.filter((o) => o.zoneId === selectedZoneId)
    : orders;

  if (!isLoaded) return <Box>Loading map...</Box>;

  return (
    <Box pt="130px" px="6">
      {/* Controls */}
      <Flex mb={4} gap={4} align="center" flexWrap="wrap">
        <Button
          colorScheme={drawingMode ? "red" : "blue"}
          onClick={() => setDrawingMode(drawingMode ? null : "polygon")}
        >
          {drawingMode ? "Cancel Drawing" : "Draw Zone"}
        </Button>

        {/* Zone filter dropdown with colored options */}
       <Select
          maxW="220px"
          value={selectedZoneId || ""}
          placeholder="Filter by Zone"
          onChange={(e) => setSelectedZoneId(Number(e.target.value) || null)}
        >
          {zones.map((zone) => (
            <option
              key={zone.id}
              value={zone.id}
              style={{
                color: "#000",
                backgroundColor: selectedZoneId === zone.id ? zone.color : "white",
                fontWeight: "bold",
              }}
            >
              {zone.name}
            </option>
          ))}
        </Select>

        <Menu>
          <MenuButton as={Button} rightIcon={<ChevronDownIcon />}>
            Manage Zones
          </MenuButton>
          <MenuList>
            {zones.map((zone) => (
              <MenuItem key={zone.id}>
                <Flex justify="space-between" align="center" width="100%">
                  <Text fontWeight="bold" color={zone.color}>
                    {zone.name}
                  </Text>
                  <HStack spacing={2}>
                    <Button size="xs" colorScheme="blue" onClick={() => editZone(zone.id)}>
                      <EditIcon />
                    </Button>
                    <Button size="xs" colorScheme="red" onClick={() => deleteZone(zone.id)}>
                      <DeleteIcon />
                    </Button>
                  </HStack>
                </Flex>
              </MenuItem>
            ))}
          </MenuList>
        </Menu>
      </Flex>

      {/* Map */}
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={centerBerlin}
        zoom={12}
        onLoad={setMap}
        options={{
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: false,
        }}
        drawingMode={drawingMode}
        onPolygonComplete={onPolygonComplete}
      >
        {drawingMode && (
          <DrawingManager
            drawingMode={window.google.maps.drawing.OverlayType.POLYGON}
            onPolygonComplete={onPolygonComplete}
            options={{
              drawingControl: false,
              polygonOptions: {
                fillColor: zoneColor,
                fillOpacity: 0.3,
                strokeWeight: 2,
                clickable: false,
                editable: false,
                zIndex: 1,
              },
            }}
          />
        )}

        {/* Zones */}
        {zones.map((zone) => (
          <Polygon
            key={zone.id}
            paths={zone.paths}
            options={{
              fillColor: zone.color,
              fillOpacity: 0.3,
              strokeColor: zone.color,
              strokeWeight: 2,
              clickable: false,
            }}
          />
        ))}

        {/* Drivers */}
        {filteredDrivers.map((driver) => (
          <Marker
            key={`driver-${driver.id}`}
            position={driver.position}
            icon={{
              url: bikeMarkerIcon,
              scaledSize: new window.google.maps.Size(40, 40),
              anchor: new window.google.maps.Point(20, 20),
            }}
            onClick={() =>
              setInfoWindowData({ type: "driver", data: driver, position: driver.position })
            }
          />
        ))}

        {/* Orders */}
        {filteredOrders.map((order) => (
          <Marker
            key={`order-${order.id}`}
            position={order.position}
            icon={{
              url: basketMarkerIcon,
              scaledSize: new window.google.maps.Size(40, 40),
              anchor: new window.google.maps.Point(20, 20),
            }}
            onClick={() =>
              setInfoWindowData({ type: "order", data: order, position: order.position })
            }
          />
        ))}

        {/* InfoWindow */}
        {infoWindowData && (
          <InfoWindow
            position={infoWindowData.position}
            onCloseClick={() => setInfoWindowData(null)}
          >
            <Box maxW="200px">
              {infoWindowData.type === "driver" && (
                <>
                  <Text fontWeight="bold">Driver: {infoWindowData.data.name}</Text>
                  <Text>Zone ID: {infoWindowData.data.zoneId}</Text>
                </>
              )}
              {infoWindowData.type === "order" && (
                <>
                  <Text fontWeight="bold">Order: {infoWindowData.data.orderNumber}</Text>
                  <Text>{infoWindowData.data.details}</Text>
                </>
              )}
            </Box>
          </InfoWindow>
        )}
      </GoogleMap>

      {/* Modal for Add/Edit Zone */}
      <Modal isOpen={showZoneModal} onClose={() => setShowZoneModal(false)}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{editingZoneId ? "Edit Zone" : "Add Zone"}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Stack spacing={4}>
              <Box>
                <Text mb={1}>Zone Name</Text>
                <Input
                  value={zoneName}
                  onChange={(e) => setZoneName(e.target.value)}
                  placeholder="Enter zone name"
                />
              </Box>
              <Box>
                <Text mb={1}>Zone Color</Text>
                <Input
                  type="color"
                  value={zoneColor}
                  onChange={(e) => setZoneColor(e.target.value)}
                />
              </Box>
              <Box>
                <Text mb={1}>Polygon Points Count: {polygonPaths.length}</Text>
                <Text fontSize="sm" color="gray.600">
                  Draw the zone on the map first.
                </Text>
              </Box>
            </Stack>
          </ModalBody>

          <ModalFooter>
            <Button mr={3} onClick={() => setShowZoneModal(false)}>
              Cancel
            </Button>
            <Button colorScheme="blue" onClick={saveZone}>
              Save
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
