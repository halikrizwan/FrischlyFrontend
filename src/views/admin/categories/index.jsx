// src/views/admin/categories/Settings.jsx
import React, { useState } from "react";
import {
  Box,
  Button,
  Flex,
  IconButton,
  Image,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Switch,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";

const emptyCategory = {
  id: null,
  name: "",
  image: "",
  active: true,
};

export default function Settings() {
  const [categories, setCategories] = useState([
  {
    id: 1,
    name: 'Fruits & Vegetables',
    image: require('./assets/images/fruit-removebg-preview.png'),
    active: true,
  },
  {
    id: 4,
    name: 'Dairy & Eggs',
    image: require('./assets/images/milk.png'),
    active: false,
  },
  {
    id: 8,
    name: 'Canned Goods',
    image: require('./assets/images/can.png'),
    active: true,
  },
]);
  const [editingCategory, setEditingCategory] = useState(emptyCategory);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  const handleAddClick = () => {
    setEditingCategory(emptyCategory);
    onOpen();
  };

  const handleEditClick = (category) => {
    setEditingCategory(category);
    onOpen();
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditingCategory((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setEditingCategory((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!editingCategory.name.trim()) {
      toast({ title: "Name is required", status: "error", duration: 3000 });
      return;
    }

    if (!editingCategory.image) {
      toast({ title: "Image is required", status: "error", duration: 3000 });
      return;
    }

    if (editingCategory.id === null) {
      setCategories((prev) => [
        ...prev,
        { ...editingCategory, id: Date.now() },
      ]);
      toast({ title: "Category added", status: "success", duration: 3000 });
    } else {
      setCategories((prev) =>
        prev.map((cat) =>
          cat.id === editingCategory.id ? editingCategory : cat
        )
      );
      toast({ title: "Category updated", status: "success", duration: 3000 });
    }

    onClose();
  };

  const handleDelete = (id) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
    toast({ title: "Category deleted", status: "info", duration: 3000 });
  };

  return (
    <Box pt={{ base: "130px", md: "80px", xl: "80px" }} px={6} maxW="100vw">
      <Flex mb={4} justify="space-between" align="center">
        <Text fontSize="2xl" fontWeight="bold">
          Category Management
        </Text>
        <Button leftIcon={<FiPlus />} colorScheme="teal" onClick={handleAddClick}>
          Add Category
        </Button>
      </Flex>

      <Table variant="simple" size="md" minW="600px">
        <Thead>
          <Tr>
            <Th>Name</Th>
            <Th>Image</Th>
            <Th>Status</Th>
            <Th>Actions</Th>
          </Tr>
        </Thead>
        <Tbody>
          {categories.length === 0 && (
            <Tr>
              <Td colSpan={4} textAlign="center" color="gray.500">
                No categories yet.
              </Td>
            </Tr>
          )}
          {categories.map((cat) => (
            <Tr key={cat.id}>
              <Td>{cat.name}</Td>
              <Td>
                <Image src={cat.image} alt={cat.name} boxSize="50px" objectFit="contain" />
              </Td>
              <Td>{cat.active ? "Active" : "Inactive"}</Td>
              <Td>
                <IconButton
                  aria-label="Edit"
                  icon={<FiEdit2 />}
                  size="sm"
                  mr={2}
                  onClick={() => handleEditClick(cat)}
                />
                <IconButton
                  aria-label="Delete"
                  icon={<FiTrash2 />}
                  size="sm"
                  colorScheme="red"
                  onClick={() => handleDelete(cat.id)}
                />
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>

      {/* Add/Edit Category Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="md" isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{editingCategory.id ? "Edit" : "Add"} Category</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Box mb={4}>
              <Text mb={1}>Category Name</Text>
              <Input
                name="name"
                value={editingCategory.name}
                onChange={handleInputChange}
                placeholder="Enter category name"
              />
            </Box>

            <Box mb={4}>
              <Text mb={1}>Image URL or Upload</Text>
              <Input
                name="image"
                value={editingCategory.image.startsWith("data:") ? "" : editingCategory.image}
                onChange={(e) =>
                  setEditingCategory((prev) => ({ ...prev, image: e.target.value }))
                }
                placeholder="Paste image URL or upload below"
              />
              <Input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                mt={2}
              />
              {editingCategory.image && (
                <Image
                  src={editingCategory.image}
                  mt={3}
                  boxSize="80px"
                  objectFit="contain"
                  borderRadius="md"
                />
              )}
            </Box>

            <Flex align="center" mb={4}>
              <Text mr={4}>Active Status</Text>
              <Switch
                name="active"
                isChecked={editingCategory.active}
                onChange={(e) =>
                  setEditingCategory((prev) => ({
                    ...prev,
                    active: e.target.checked,
                  }))
                }
              />
            </Flex>
          </ModalBody>

          <ModalFooter>
            <Button mr={3} onClick={onClose}>
              Cancel
            </Button>
            <Button colorScheme="teal" onClick={handleSave}>
              {editingCategory.id ? "Update" : "Add"}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
