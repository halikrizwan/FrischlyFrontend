import React, { useState } from "react";
import {
Box,
Table,
Thead,
Tbody,
Tr,
Th,
Td,
Text,
Button,
IconButton,
useDisclosure,
Modal,
ModalOverlay,
ModalContent,
ModalHeader,
ModalCloseButton,
ModalBody,
Select,
Badge,
Flex,
SimpleGrid,
} from "@chakra-ui/react";
import { MdLocationOn, MdEdit, MdCancel } from "react-icons/md";
import { FaCheckCircle } from "react-icons/fa";

const ordersData = [
{
orderId: "ORD1001",
customerName: "John Doe",
address: "Dubai Marina, Dubai",
status: "Delivered",
location: { lat: 25.0771, lng: 55.1334 },
total: "AED 120.50",
productsCount: 5,
driver: "Ahmed",
zone: "Zone 1",
},
{
orderId: "ORD1002",
customerName: "Sarah Smith",
address: "Business Bay, Dubai",
status: "In Progress",
location: { lat: 25.1841, lng: 55.2604 },
total: "AED 85.00",
productsCount: 3,
driver: "Ravi",
zone: "Zone 3",
},
{
orderId: "ORD1003",
customerName: "Ali Khan",
address: "JVC, Dubai",
status: "Pending",
location: { lat: 25.0571, lng: 55.2094 },
total: "AED 140.00",
productsCount: 7,
driver: "Khalid",
zone: "Zone 2",
},
{
orderId: "ORD1004",
customerName: "Aisha Al Nahyan",
address: "Al Barsha, Dubai",
status: "Canceled",
location: { lat: 25.1091, lng: 55.2074 },
total: "AED 60.00",
productsCount: 2,
driver: "Zain",
zone: "Zone 4",
},
{
orderId: "ORD1005",
customerName: "Mark Lee",
address: "Dubai Silicon Oasis",
status: "Delivered",
location: { lat: 25.123, lng: 55.402 },
total: "AED 200.00",
productsCount: 8,
driver: "Sami",
zone: "Zone 5",
},
{
orderId: "ORD1006",
customerName: "Fatima Yusuf",
address: "Jumeirah Lake Towers",
status: "In Progress",
location: { lat: 25.069, lng: 55.144 },
total: "AED 112.00",
productsCount: 4,
driver: "Mansoor",
zone: "Zone 2",
},
{
orderId: "ORD1007",
customerName: "Carlos Gutierrez",
address: "Downtown Dubai",
status: "Pending",
location: { lat: 25.1972, lng: 55.2744 },
total: "AED 130.00",
productsCount: 6,
driver: "Ammar",
zone: "Zone 1",
},
{
orderId: "ORD1008",
customerName: "Mohamed Salah",
address: "Palm Jumeirah",
status: "Delivered",
location: { lat: 25.1122, lng: 55.1383 },
total: "AED 95.00",
productsCount: 3,
driver: "Omar",
zone: "Zone 6",
},
{
orderId: "ORD1009",
customerName: "Jenny Wu",
address: "Al Nahda, Dubai",
status: "Canceled",
location: { lat: 25.2962, lng: 55.3713 },
total: "AED 70.00",
productsCount: 2,
driver: "Bilal",
zone: "Zone 5",
},
{
orderId: "ORD1010",
customerName: "Imran Ashraf",
address: "Dubai Hills",
status: "In Progress",
location: { lat: 25.0951, lng: 55.2634 },
total: "AED 160.00",
productsCount: 5,
driver: "Naveed",
zone: "Zone 3",
},
];

const statusColor = {
Delivered: "green",
"In Progress": "blue",
Pending: "orange",
Canceled: "red",
};

const OrdersPage = () => {
const { isOpen, onOpen, onClose } = useDisclosure();
const [selectedLocation, setSelectedLocation] = useState(null);

const handleMapOpen = (location) => {
setSelectedLocation(location);
onOpen();
};

return (
<Box pt="130px" px="6">
<Box overflowX="auto">
<Table variant="simple">
<Thead>
<Tr>
<Th>Order #</Th>
<Th>Customer</Th>
<Th>Address</Th>
<Th>Status</Th>
<Th>Location</Th>
<Th>Total</Th>
<Th>Products</Th>
<Th>Driver</Th>
<Th>Zone</Th>
<Th>Actions</Th>
</Tr>
</Thead>
<Tbody>
{ordersData.map((order, idx) => (
<Tr key={idx}>
<Td>{order.orderId}</Td>
<Td>{order.customerName}</Td>
<Td>{order.address}</Td>
<Td>
<Badge colorScheme={statusColor[order.status]}>
{order.status}
</Badge>
</Td>
<Td>
<IconButton
icon={<MdLocationOn />}
aria-label="Location"
onClick={() => handleMapOpen(order.location)}
/>
</Td>
<Td>{order.total}</Td>
<Td>{order.productsCount}</Td>
<Td>{order.driver}</Td>
<Td>{order.zone}</Td>
<Td>
<Flex gap="2">
<IconButton
icon={<MdCancel />}
size="sm"
colorScheme="red"
aria-label="Cancel"
/>
<Select size="sm" defaultValue={order.status}>
{Object.keys(statusColor).map((status) => (
<option key={status} value={status}>
{status}
</option>
))}
</Select>
</Flex>
</Td>
</Tr>
))}
</Tbody>
</Table>
</Box>
<Modal isOpen={isOpen} onClose={onClose} size="xl">
    <ModalOverlay />
    <ModalContent>
      <ModalHeader>Delivery Location</ModalHeader>
      <ModalCloseButton />
      <ModalBody>
        {selectedLocation ? (
          <Box
            width="100%"
            height="400px"
            border="1px solid #ccc"
            borderRadius="md"
            textAlign="center"
            p="4"
          >
            <Text>
              Map view showing location at Latitude:{" "}
              {selectedLocation.lat}, Longitude: {selectedLocation.lng}
            </Text>
          </Box>
        ) : (
          <Text>No location selected</Text>
        )}
      </ModalBody>
    </ModalContent>
  </Modal>
</Box>
);
};

export default OrdersPage;