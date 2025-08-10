import React, { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  IconButton,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useColorModeValue,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import {
  createColumnHelper,
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import { MdEdit, MdDelete, MdLocationOn } from "react-icons/md";

const dummyDrivers = [
  {
    id: 1,
    name: "Ali Khan",
    vehicleNumber: "ABC-1234",
    zone: "Zone 1",
    phone: "+971 50 1234567",
    location: { lat: 25.276987, lng: 55.296249 }, // Dubai example coords
    active: true,
  },
  {
    id: 2,
    name: "Sara Ahmed",
    vehicleNumber: "XYZ-5678",
    zone: "Zone 2",
    phone: "+971 55 7654321",
    location: { lat: 24.453884, lng: 54.377343 }, // Abu Dhabi coords
    active: false,
  },
  {
    id: 3,
    name: "Omar Ali",
    vehicleNumber: "DEF-9876",
    zone: "Zone 3",
    phone: "+971 52 1122334",
    location: { lat: 25.204849, lng: 55.270783 },
    active: true,
  },
];

const zones = ["Zone 1", "Zone 2", "Zone 3", "Zone 4"];

const columnHelper = createColumnHelper();

export default function DriverManagement() {
  const [drivers, setDrivers] = useState(dummyDrivers);
  const [editingDriver, setEditingDriver] = useState(null); // null means adding new
  const [selectedLocation, setSelectedLocation] = useState(null);

  const {
    isOpen: isAddEditOpen,
    onOpen: onAddEditOpen,
    onClose: onAddEditClose,
  } = useDisclosure();

  const {
    isOpen: isLocationOpen,
    onOpen: onLocationOpen,
    onClose: onLocationClose,
  } = useDisclosure();

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    vehicleNumber: "",
    zone: "",
    phone: "",
    active: true,
    location: { lat: "", lng: "" },
  });

  // Open form modal for add or edit
  const openFormModal = (driver = null) => {
    if (driver) {
      setEditingDriver(driver.id);
      setFormData({
        name: driver.name,
        vehicleNumber: driver.vehicleNumber,
        zone: driver.zone,
        phone: driver.phone,
        active: driver.active,
        location: {
          lat: driver.location.lat.toString(),
          lng: driver.location.lng.toString(),
        },
      });
    } else {
      setEditingDriver(null);
      setFormData({
        name: "",
        vehicleNumber: "",
        zone: "",
        phone: "",
        active: true,
        location: { lat: "", lng: "" },
      });
    }
    onAddEditOpen();
  };

  // Handle form field changes
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLocationChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      location: {
        ...prev.location,
        [field]: value,
      },
    }));
  };

  // Save driver (add or update)
  const handleSave = () => {
    if (!formData.name.trim() || !formData.vehicleNumber.trim() || !formData.zone || !formData.phone.trim() || !formData.location.lat || !formData.location.lng) {
      alert("Please fill all required fields");
      return;
    }

    if (editingDriver) {
      setDrivers((prev) =>
        prev.map((d) =>
          d.id === editingDriver
            ? {
                ...d,
                name: formData.name,
                vehicleNumber: formData.vehicleNumber,
                zone: formData.zone,
                phone: formData.phone,
                active: formData.active,
                location: {
                  lat: parseFloat(formData.location.lat),
                  lng: parseFloat(formData.location.lng),
                },
              }
            : d
        )
      );
    } else {
      const newDriver = {
        id: Date.now(),
        name: formData.name,
        vehicleNumber: formData.vehicleNumber,
        zone: formData.zone,
        phone: formData.phone,
        active: formData.active,
        location: {
          lat: parseFloat(formData.location.lat),
          lng: parseFloat(formData.location.lng),
        },
      };
      setDrivers((prev) => [...prev, newDriver]);
    }
    onAddEditClose();
  };

  // Delete driver
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this driver?")) {
      setDrivers((prev) => prev.filter((d) => d.id !== id));
    }
  };

  // Toggle active status
  const toggleActive = (id) => {
    setDrivers((prev) =>
      prev.map((d) => (d.id === id ? { ...d, active: !d.active } : d))
    );
  };

  // Show location modal
  const showLocation = (location) => {
    setSelectedLocation(location);
    onLocationOpen();
  };

  const textColor = useColorModeValue("secondaryGray.900", "white");
  const borderColor = useColorModeValue("gray.200", "whiteAlpha.100");
  const colorBG = useColorModeValue("gray.50", "gray.600");

  // Define table columns
  const columns = [
    columnHelper.accessor("name", {
      header: "Driver Name",
      cell: (info) => <Text fontWeight="medium">{info.getValue()}</Text>,
    }),
    columnHelper.accessor("vehicleNumber", {
      header: "Vehicle Number",
      cell: (info) => <Text>{info.getValue()}</Text>,
    }),
    columnHelper.accessor("zone", {
      header: "Zone Assigned",
      cell: (info) => <Text>{info.getValue()}</Text>,
    }),
    columnHelper.accessor("phone", {
      header: "Phone Number",
      cell: (info) => <Text>{info.getValue()}</Text>,
    }),
    columnHelper.accessor("location", {
      header: "Location",
      cell: (info) => (
        <IconButton
          icon={<MdLocationOn />}
          aria-label="Show Location"
          onClick={() => showLocation(info.getValue())}
          variant="ghost"
          colorScheme="blue"
          size="sm"
        />
      ),
    }),
    columnHelper.accessor("active", {
      header: "Active",
      cell: (info) => (
        <Checkbox
          isChecked={info.getValue()}
          onChange={() => toggleActive(info.row.original.id)}
          colorScheme="green"
        />
      ),
    }),
    columnHelper.accessor("actions", {
      header: "Actions",
      cell: (info) => {
        const driver = info.row.original;
        return (
          <Flex gap={2}>
            <IconButton
              icon={<MdEdit />}
              aria-label="Edit Driver"
              size="sm"
              colorScheme="yellow"
              onClick={() => openFormModal(driver)}
            />
            <IconButton
              icon={<MdDelete />}
              aria-label="Delete Driver"
              size="sm"
              colorScheme="red"
              onClick={() => handleDelete(driver.id)}
            />
          </Flex>
        );
      },
    }),
  ];

  const table = useReactTable({
    data: drivers,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Box pt={{ base: "130px", md: "80px", xl: "80px" }} px={4}>
      <Flex justifyContent="space-between" mb={4} alignItems="center">
        <Text fontSize="2xl" fontWeight="bold" color={textColor}>
          Driver Management
        </Text>
        <Button colorScheme="blue" onClick={() => openFormModal()}>
          + Add Driver
        </Button>
      </Flex>

      <Box overflowX="auto" borderWidth={1} borderColor={borderColor} borderRadius="md">
        <Table variant="simple" size="md" minWidth="800px">
          <Thead bg={useColorModeValue("gray.100", "gray.700")}>
            {table.getHeaderGroups().map((headerGroup) => (
              <Tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <Th key={header.id} borderColor={borderColor} whiteSpace="nowrap">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </Th>
                ))}
              </Tr>
            ))}
          </Thead>
          <Tbody>
            {table.getRowModel().rows.map((row) => (
              <Tr key={row.id} _hover={{ bg: colorBG }}>
                {row.getVisibleCells().map((cell) => (
                  <Td key={cell.id} borderColor={borderColor} whiteSpace="nowrap">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Td>
                ))}
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>

      {/* Add/Edit Driver Modal */}
      <Modal isOpen={isAddEditOpen} onClose={onAddEditClose} size="lg" isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{editingDriver ? "Edit Driver" : "Add Driver"}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4} align="stretch">
              <FormControl isRequired>
                <FormLabel>Driver Name</FormLabel>
                <Input
                  placeholder="Enter driver name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Vehicle Number</FormLabel>
                <Input
                  placeholder="Enter vehicle number"
                  value={formData.vehicleNumber}
                  onChange={(e) => handleChange("vehicleNumber", e.target.value)}
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Zone Assigned</FormLabel>
                <select
                  style={{
                    width: "100%",
                    padding: "8px",
                    borderRadius: "6px",
                    borderColor: "#CBD5E0",
                  }}
                  value={formData.zone}
                  onChange={(e) => handleChange("zone", e.target.value)}
                >
                  <option value="" disabled>
                    Select zone
                  </option>
                  {zones.map((z) => (
                    <option key={z} value={z}>
                      {z}
                    </option>
                  ))}
                </select>
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Phone Number</FormLabel>
                <Input
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Location Latitude</FormLabel>
                <Input
                  placeholder="Latitude"
                  type="number"
                  value={formData.location.lat}
                  onChange={(e) => handleLocationChange("lat", e.target.value)}
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Location Longitude</FormLabel>
                <Input
                  placeholder="Longitude"
                  type="number"
                  value={formData.location.lng}
                  onChange={(e) => handleLocationChange("lng", e.target.value)}
                />
              </FormControl>
              <FormControl display="flex" alignItems="center">
                <Checkbox
                  isChecked={formData.active}
                  onChange={(e) => handleChange("active", e.target.checked)}
                  colorScheme="green"
                >
                  Active
                </Checkbox>
              </FormControl>
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onAddEditClose}>
              Cancel
            </Button>
            <Button colorScheme="blue" onClick={handleSave}>
              {editingDriver ? "Update" : "Add"}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Location Modal */}
      <Modal isOpen={isLocationOpen} onClose={onLocationClose} isCentered size="md">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Driver Location</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {selectedLocation ? (
              <Box>
                <Text>Latitude: {selectedLocation.lat}</Text>
                <Text>Longitude: {selectedLocation.lng}</Text>
                <Box
                  mt={4}
                  width="100%"
                  height="300px"
                  bg="gray.100"
                  borderRadius="md"
                  display="flex"
                  justifyContent="center"
                  alignItems="center"
                  color="gray.500"
                  fontWeight="bold"
                  userSelect="none"
                >
                  {/* Replace this with actual map component */}
                  Map placeholder
                </Box>
              </Box>
            ) : (
              <Text>No location data</Text>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  );
}
