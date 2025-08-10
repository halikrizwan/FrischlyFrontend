// src/views/admin/heroSlider/Settings.jsx
import React, { useState } from "react";
import {
  Box,
  Button,
  Flex,
  IconButton,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Checkbox,
  Stack,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  Input,
  Switch,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

// Categories list (simplified here, add your full list)
export const categories = [
  { id: 1, name: "Fruits & Vegetables" },
  { id: 2, name: "Oils & Seasoning" },
  { id: 3, name: "Sweet Snacks" },
  { id: 4, name: "Dairy & Eggs" },
  { id: 5, name: "Bakery & Breads" },
  // ...add all your categories here
];

const emptySlider = {
  id: null,
  name: "",
  categoryIds: [],
  active: true,
};

export default function Settings() {
  const [sliders, setSliders] = useState([]);
  const [editingSlider, setEditingSlider] = useState(emptySlider);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  const onAddClick = () => {
    setEditingSlider(emptySlider);
    onOpen();
  };

  const onEditClick = (slider) => {
    setEditingSlider(slider);
    onOpen();
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditingSlider((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const toggleCategory = (catId) => {
    setEditingSlider((prev) => {
      const newCategoryIds = prev.categoryIds.includes(catId)
        ? prev.categoryIds.filter((id) => id !== catId)
        : [...prev.categoryIds, catId];
      return { ...prev, categoryIds: newCategoryIds };
    });
  };

  const onSave = () => {
    if (!editingSlider.name.trim()) {
      toast({ title: "Name is required.", status: "error", duration: 3000 });
      return;
    }
    if (editingSlider.categoryIds.length === 0) {
      toast({ title: "Select at least one category.", status: "error", duration: 3000 });
      return;
    }

    if (editingSlider.id === null) {
      setSliders((prev) => [
        ...prev,
        { ...editingSlider, id: Date.now() },
      ]);
      toast({ title: "Slider added.", status: "success", duration: 3000 });
    } else {
      setSliders((prev) =>
        prev.map((s) => (s.id === editingSlider.id ? editingSlider : s))
      );
      toast({ title: "Slider updated.", status: "success", duration: 3000 });
    }
    onClose();
  };

  const onDelete = (id) => {
    setSliders((prev) => prev.filter((s) => s.id !== id));
    toast({ title: "Slider deleted.", status: "info", duration: 3000 });
  };

  return (
    <Box pt={{ base: "130px", md: "80px", xl: "80px" }} px={6} maxW="100vw" overflowX="auto">
      <Flex mb={4} justify="space-between" align="center">
        <Text fontSize="2xl" fontWeight="bold">
          Slider Management
        </Text>
        <Button leftIcon={<FiPlus />} colorScheme="teal" onClick={onAddClick}>
          Add Slider
        </Button>
      </Flex>

      <Table variant="simple" size="md" w="100%" minW="600px">
        <Thead>
          <Tr>
            <Th>Name</Th>
            <Th>Categories</Th>
            <Th>Status</Th>
            <Th>Actions</Th>
          </Tr>
        </Thead>
        <Tbody>
          {sliders.length === 0 && (
            <Tr>
              <Td colSpan={4} textAlign="center" color="gray.500">
                No sliders added yet.
              </Td>
            </Tr>
          )}
          {sliders.map((slider) => {
            const sliderCategories = categories
              .filter((cat) => slider.categoryIds.includes(cat.id))
              .map((c) => c.name)
              .join(", ");

            return (
              <Tr key={slider.id}>
                <Td>{slider.name}</Td>
                <Td>{sliderCategories}</Td>
                <Td>{slider.active ? "Active" : "Inactive"}</Td>
                <Td>
                  <IconButton
                    aria-label="Edit"
                    icon={<FiEdit2 />}
                    size="sm"
                    mr={2}
                    onClick={() => onEditClick(slider)}
                  />
                  <IconButton
                    aria-label="Delete"
                    icon={<FiTrash2 />}
                    size="sm"
                    colorScheme="red"
                    onClick={() => onDelete(slider.id)}
                  />
                </Td>
              </Tr>
            );
          })}
        </Tbody>
      </Table>

      {/* Add/Edit Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="md" isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{editingSlider.id ? "Edit Slider" : "Add Slider"}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Box mb={4}>
              <Text mb={1}>Slider Name</Text>
              <Input
                name="name"
                value={editingSlider.name}
                onChange={handleInputChange}
                placeholder="Enter slider name"
              />
            </Box>

            <Box mb={4}>
              <Text mb={2}>Select Categories</Text>
              <Stack maxH="150px" overflowY="auto" border="1px solid" borderColor="gray.200" p={2} borderRadius="md">
                {categories.map((cat) => (
                  <Checkbox
                    key={cat.id}
                    isChecked={editingSlider.categoryIds.includes(cat.id)}
                    onChange={() => toggleCategory(cat.id)}
                  >
                    {cat.name}
                  </Checkbox>
                ))}
              </Stack>
            </Box>

            <Flex align="center" mb={4}>
              <Text mr={4}>Active Status</Text>
              <Switch
                name="active"
                isChecked={editingSlider.active}
                onChange={(e) =>
                  setEditingSlider((prev) => ({ ...prev, active: e.target.checked }))
                }
              />
            </Flex>
          </ModalBody>

          <ModalFooter>
            <Button mr={3} onClick={onClose}>
              Cancel
            </Button>
            <Button colorScheme="teal" onClick={onSave}>
              {editingSlider.id ? "Update" : "Add"}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
