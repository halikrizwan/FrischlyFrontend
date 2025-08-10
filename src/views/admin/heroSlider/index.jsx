// src/views/admin/heroSlider/index.jsx
import React, { useState } from "react";
import {
  Box,
  Button,
  Flex,
  Input,
  Text,
  SimpleGrid,
} from "@chakra-ui/react";
import Banner from "./components/Banner";

const defaultBanner = {
  title: "Discover, collect, and sell extraordinary NFTs",
  description:
    "Enter in this creative world. Discover now the latest NFTs or start creating your own!",
  buttonText: "Discover now",
  buttonColor: "#319795", // teal
  titleColor: "#FFFFFF",
  descriptionColor: "#E3DAFF",
  backgroundImage: "",
  backgroundColor: "#1A202C",
};

const Marketplace = () => {
  const [banners, setBanners] = useState([defaultBanner]);
  const [selected, setSelected] = useState(0);

  const handleChange = (key, value) => {
    const updated = [...banners];
    updated[selected][key] = value;
    setBanners(updated);
  };

  const addBanner = () => {
    setBanners([...banners, { ...defaultBanner }]);
    setSelected(banners.length);
  };

  const deleteBanner = (indexToRemove) => {
    const updated = banners.filter((_, idx) => idx !== indexToRemove);
    setBanners(updated);
    setSelected((prev) => (indexToRemove === prev ? 0 : Math.max(0, prev - 1)));
  };

  return (
    <Box pt={{ base: "100px", md: "80px", xl: "80px" }} px="6">
      {/* Add Banner Button */}
      <Flex justify="space-between" align="center" mb="4">
        <Text fontSize="xl" fontWeight="bold">
          Hero Slider Editor
        </Text>
        <Button onClick={addBanner} colorScheme="teal">
          + Add Banner
        </Button>
      </Flex>

      {/* Scrollable Banner Slider */}
      <Flex overflowX="auto" pb="4">
        {banners.map((banner, index) => (
          <Box
            key={index}
            position="relative"
            border={index === selected ? "2px solid teal" : "2px solid transparent"}
            borderRadius="lg"
            cursor="pointer"
            onClick={() => setSelected(index)}
            minW="420px"
            mr="4"
          >
            {/* Delete Button */}
            <Button
              position="absolute"
              top="2"
              right="2"
              size="xs"
              colorScheme="red"
              onClick={(e) => {
                e.stopPropagation();
                deleteBanner(index);
              }}
            >
              ×
            </Button>

            <Banner {...banner} />
          </Box>
        ))}
      </Flex>

      {/* Editable Fields */}
      {banners.length > 0 && (
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="4" mt="6">
          <Box>
            <Text fontWeight="bold">Header</Text>
            <Input
              value={banners[selected].title}
              onChange={(e) => handleChange("title", e.target.value)}
            />
          </Box>
          <Box>
            <Text fontWeight="bold">Header Color (Hex)</Text>
            <Input
              value={banners[selected].titleColor}
              onChange={(e) => handleChange("titleColor", e.target.value)}
              placeholder="#FFFFFF"
            />
          </Box>
          <Box>
            <Text fontWeight="bold">Description</Text>
            <Input
              value={banners[selected].description}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </Box>
          <Box>
            <Text fontWeight="bold">Description Color (Hex)</Text>
            <Input
              value={banners[selected].descriptionColor}
              onChange={(e) => handleChange("descriptionColor", e.target.value)}
              placeholder="#E3DAFF"
            />
          </Box>
          <Box>
            <Text fontWeight="bold">Button Text</Text>
            <Input
              value={banners[selected].buttonText}
              onChange={(e) => handleChange("buttonText", e.target.value)}
            />
          </Box>
          <Box>
            <Text fontWeight="bold">Button Color (Hex)</Text>
            <Input
              value={banners[selected].buttonColor}
              onChange={(e) => handleChange("buttonColor", e.target.value)}
              placeholder="#319795"
            />
          </Box>
          <Box>
            <Text fontWeight="bold">Background Image URL</Text>
            <Input
              value={banners[selected].backgroundImage}
              onChange={(e) => handleChange("backgroundImage", e.target.value)}
            />
          </Box>
          <Box>
            <Text fontWeight="bold">Fallback Background Color (Hex)</Text>
            <Input
              value={banners[selected].backgroundColor}
              onChange={(e) => handleChange("backgroundColor", e.target.value)}
              placeholder="#1A202C"
            />
          </Box>
        </SimpleGrid>
      )}
    </Box>
  );
};

export default Marketplace;
