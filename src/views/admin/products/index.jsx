import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Flex,
  Grid,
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
  Select,
  Spinner,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useDisclosure,
  HStack,
  NumberInput,
  NumberInputField,
} from '@chakra-ui/react';
import { AddIcon, DeleteIcon, EditIcon } from '@chakra-ui/icons';
import axios from 'axios';

const API_BASE = 'http://frischly.eu-north-1.elasticbeanstalk.com/api/products'; // Your API URL
const PAGE_SIZE = 15;

const ProductManagement = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isImageModalOpen,
    onOpen: onImageModalOpen,
    onClose: onImageModalClose,
  } = useDisclosure();

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({});
  const [editIndex, setEditIndex] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);

  // Image upload
  const [imageUploadIndex, setImageUploadIndex] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  // -- FETCH PRODUCTS FOR PAGE
  const fetchProducts = async (page = 1) => {
    setLoading(true);
    try {
      const res = await axios.get(API_BASE, {
        params: { page },
      });
      const data = res.data;
      if (Array.isArray(data.products)) {
        setProducts(data.products);
        setCurrentPage(data.currentPage || page);
        setTotalPages(data.totalPages || 1);
      } else {
        setProducts([]);
        setTotalPages(1);
        setCurrentPage(1);
      }
    } catch (error) {
      console.error('Fetch products error:', error);
      setProducts([]);
      setTotalPages(1);
      setCurrentPage(1);
    } finally {
      setLoading(false);
    }
  };

  // On mount fetch first page
  useEffect(() => {
    fetchProducts(1);
  }, []);

  // -- FORM HANDLERS

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    try {
      if (editIndex !== null) {
        const productId = products[editIndex].id || products[editIndex]._id;
        await axios.put(`${API_BASE}/${productId}`, form);
      } else {
        await axios.post(API_BASE, form);
      }
      onClose();
      setForm({});
      setEditIndex(null);
      fetchProducts(currentPage); // reload current page after save
    } catch (error) {
      console.error('Save product error:', error);
    }
  };

  const handleEdit = (index) => {
    setForm(products[index]);
    setEditIndex(index);
    onOpen();
  };

  const handleDelete = async (index) => {
    try {
      const productId = products[index].id || products[index]._id;
      await axios.delete(`${API_BASE}/${productId}`);
      fetchProducts(currentPage); // reload after delete
    } catch (error) {
      console.error('Delete product error:', error);
    }
  };

  // Image Upload Modal Handlers
  const openImageUploadModal = (index) => {
    setImageUploadIndex(index);
    setImageFile(null);
    onImageModalOpen();
  };

  const handleImageUpload = async () => {
    if (imageUploadIndex === null || !imageFile) return;
    try {
      const productId = products[imageUploadIndex].id || products[imageUploadIndex]._id;
      const formData = new FormData();
      formData.append('image', imageFile);

      const res = await axios.post(`${API_BASE}/${productId}/upload-image`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      // Update product image locally
      const updatedProducts = [...products];
      updatedProducts[imageUploadIndex] = res.data;
      setProducts(updatedProducts);

      setImageFile(null);
      setImageUploadIndex(null);
      onImageModalClose();
    } catch (error) {
      console.error('Image upload error:', error);
    }
  };

  // Pagination Controls
  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    fetchProducts(page);
  };

  // Pagination page numbers logic
  const getPageNumbers = () => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    let start = Math.max(currentPage - 1, 2);
    let end = Math.min(currentPage + 1, totalPages - 1);

    if (currentPage === 1) {
      start = 2;
      end = 3;
    }
    if (currentPage === totalPages) {
      start = totalPages - 2;
      end = totalPages - 1;
    }

    const pages = [];
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  const pageNumbers = getPageNumbers();

  // Jump to page input state and handlers
  const [jumpPage, setJumpPage] = useState('');
  const handleJumpInput = (value) => {
    if (/^\d*$/.test(value)) setJumpPage(value);
  };
  const handleJumpGo = () => {
    const p = Number(jumpPage);
    if (p >= 1 && p <= totalPages) {
      fetchProducts(p);
      setJumpPage('');
    }
  };

  return (
    <Box p="6" pt={{ base: '120px', md: '80px' }}>
      <Flex mb="4" justify="space-between" align="center" flexWrap="wrap" gap={2}>
        {/* Search disabled because backend does not support it yet */}
        <Input
          placeholder="Search (disabled, backend pagination only)"
          maxW="300px"
          isDisabled
        />
        <Button leftIcon={<AddIcon />} colorScheme="teal" onClick={onOpen} isDisabled={loading}>
          Add Product
        </Button>
      </Flex>

      {loading ? (
        <Flex justify="center" align="center" minH="300px">
          <Spinner size="xl" thickness="4px" speed="0.65s" color="teal.500" />
        </Flex>
      ) : (
        <Box overflowX="auto">
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Image</Th>
                <Th>Name</Th>
                <Th>Category</Th>
                <Th>Weight</Th>
                <Th>Price</Th>
                <Th>Discount</Th>
                <Th>Stock</Th>
                <Th>Origin</Th>
                <Th>Status</Th>
                <Th>Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {products.map((prod, i) => (
                <Tr key={prod.id || prod._id}>
                  <Td>
                    <Image
                      src={
                        typeof prod.image === 'string'
                          ? prod.image
                          : prod.image?.default || 'https://www.freeiconspng.com/thumbs/no-image-icon/no-image-icon-4.png'
                      }
                      alt={prod.name}
                      boxSize="40px"
                      borderRadius="md"
                      objectFit="cover"
                    />
                  </Td>
                  <Td>{prod.name}</Td>
                  <Td>{prod.category}</Td>
                  <Td>{prod.weight}</Td>
                  <Td>{prod.price}</Td>
                  <Td>{prod.discountPrice}</Td>
                  <Td>{prod.stock}</Td>
                  <Td>{prod.origin}</Td>
                  <Td>
                    <Checkbox
                      isChecked={prod.status === 'Active'}
                      onChange={(e) => {
                        const updated = [...products];
                        const prodIndex = products.findIndex(
                          (p) => (p.id || p._id) === (prod.id || prod._id)
                        );
                        if (prodIndex !== -1) {
                          updated[prodIndex].status = e.target.checked ? 'Active' : 'Inactive';
                          setProducts(updated);
                        }
                      }}
                    >
                      {prod.status}
                    </Checkbox>
                  </Td>
                  <Td>
                    <IconButton
                      icon={<EditIcon />}
                      mr={2}
                      onClick={() => handleEdit(i)}
                      size="sm"
                      aria-label="Edit"
                    />
                    <IconButton
                      icon={<DeleteIcon />}
                      colorScheme="red"
                      onClick={() => handleDelete(i)}
                      size="sm"
                      aria-label="Delete"
                      mr={2}
                    />
                    <IconButton
                      icon={<AddIcon />}
                      colorScheme="blue"
                      onClick={() => openImageUploadModal(i)}
                      size="sm"
                      aria-label="Upload Image"
                    />
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>
      )}

      {/* Pagination Controls */}
      {!loading && (
        <Flex mt={4} justify="space-between" align="center" flexWrap="wrap" gap={3}>
          <HStack spacing={2}>
            <Text>Jump to page:</Text>
            <NumberInput
              size="sm"
              maxW="70px"
              min={1}
              max={totalPages}
              value={jumpPage}
              onChange={handleJumpInput}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleJumpGo();
              }}
            >
              <NumberInputField />
            </NumberInput>
            <Button size="sm" onClick={handleJumpGo} isDisabled={!jumpPage}>
              Go
            </Button>
          </HStack>

          <HStack spacing={1}>
            <Button
              size="sm"
              variant={currentPage === 1 ? 'solid' : 'outline'}
              colorScheme={currentPage === 1 ? 'teal' : 'gray'}
              onClick={() => goToPage(1)}
            >
              1
            </Button>

            {pageNumbers[0] > 2 && <Text>...</Text>}

            {pageNumbers.map((num) => (
              <Button
                key={num}
                size="sm"
                variant={currentPage === num ? 'solid' : 'outline'}
                colorScheme={currentPage === num ? 'teal' : 'gray'}
                onClick={() => goToPage(num)}
              >
                {num}
              </Button>
            ))}

            {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && <Text>...</Text>}

            {totalPages > 1 && (
              <Button
                size="sm"
                variant={currentPage === totalPages ? 'solid' : 'outline'}
                colorScheme={currentPage === totalPages ? 'teal' : 'gray'}
                onClick={() => goToPage(totalPages)}
              >
                {totalPages}
              </Button>
            )}
          </HStack>
        </Flex>
      )}

      {/* Add/Edit Product Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="xl">
        <ModalOverlay />
        <ModalContent maxW="700px">
          <ModalHeader>{editIndex !== null ? 'Edit Product' : 'Add Product'}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Grid templateColumns="repeat(2, 1fr)" gap={4}>
              <Box>
                <Text mb={1}>Product Name</Text>
                <Input
                  placeholder="Name"
                  value={form.name || ''}
                  onChange={(e) => handleChange('name', e.target.value)}
                />
              </Box>
              <Box>
                <Text mb={1}>Category</Text>
                <Input
                  placeholder="Category"
                  value={form.category || ''}
                  onChange={(e) => handleChange('category', e.target.value)}
                />
              </Box>
              <Box>
                <Text mb={1}>Weight</Text>
                <Input
                  placeholder="Weight"
                  value={form.weight || ''}
                  onChange={(e) => handleChange('weight', e.target.value)}
                />
              </Box>
              <Box>
                <Text mb={1}>Origin</Text>
                <Input
                  placeholder="Origin"
                  value={form.origin || ''}
                  onChange={(e) => handleChange('origin', e.target.value)}
                />
              </Box>
              <Box>
                <Text mb={1}>Price</Text>
                <Input
                  placeholder="Price"
                  value={form.price || ''}
                  onChange={(e) => handleChange('price', e.target.value)}
                />
              </Box>
              <Box>
                <Text mb={1}>Discount Price</Text>
                <Input
                  placeholder="Discount Price"
                  value={form.discountPrice || ''}
                  onChange={(e) => handleChange('discountPrice', e.target.value)}
                />
              </Box>
              <Box>
                <Text mb={1}>Stock</Text>
                <Input
                  placeholder="Stock"
                  value={form.stock || ''}
                  onChange={(e) => handleChange('stock', e.target.value)}
                />
              </Box>
              <Box>
                <Text mb={1}>Image URL</Text>
                <Input
                  placeholder="Main Image URL"
                  value={form.image || ''}
                  onChange={(e) => handleChange('image', e.target.value)}
                />
              </Box>
              <Box>
                <Text mb={1}>Status</Text>
                <Select
                  value={form.status || ''}
                  onChange={(e) => handleChange('status', e.target.value)}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </Select>
              </Box>
              <Box>
                <Text mb={1}>Expected Date</Text>
                <Input
                  type="date"
                  value={form.expectedDate || ''}
                  onChange={(e) => handleChange('expectedDate', e.target.value)}
                />
              </Box>
            </Grid>
          </ModalBody>
          <ModalFooter>
            <Button colorScheme="teal" mr={3} onClick={handleSave}>
              {editIndex !== null ? 'Update' : 'Add'}
            </Button>
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Image Upload Modal */}
      <Modal
        isOpen={isImageModalOpen}
        onClose={() => {
          setImageFile(null);
          setImageUploadIndex(null);
          onImageModalClose();
        }}
        size="md"
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Upload Product Image</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
            />
          </ModalBody>
          <ModalFooter>
            <Button
              colorScheme="teal"
              mr={3}
              isDisabled={!imageFile}
              onClick={handleImageUpload}
            >
              Upload
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                setImageFile(null);
                setImageUploadIndex(null);
                onImageModalClose();
              }}
            >
              Cancel
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default ProductManagement;
