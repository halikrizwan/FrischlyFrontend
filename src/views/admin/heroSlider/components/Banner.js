// src/views/admin/heroSlider/components/Banner.jsx
import React from "react";
import { Box, Button, Flex, Text } from "@chakra-ui/react";

const Banner = ({
  title,
  description,
  buttonText,
  buttonColor,
  titleColor,
  descriptionColor,
  backgroundImage,
  backgroundColor,
}) => {
  const bgStyle = backgroundImage
    ? { bgImage: `url(${backgroundImage})`, bgSize: 'cover', bgPosition: 'center' }
    : { bg: backgroundColor || 'gray.400' };

  return (
    <Flex
      direction="column"
      {...bgStyle}
      minW="400px"
      h="300px"
      py="40px"
      px="40px"
      borderRadius="30px"
      mr="20px"
      justifyContent="space-between"
    >
      <Box>
        <Text fontSize="2xl" fontWeight="700" color={titleColor} mb="4">
          {title}
        </Text>
        <Text fontSize="md" fontWeight="500" color={descriptionColor} mb="6">
          {description}
        </Text>
      </Box>
      <Flex align="center">
        <Button
          bg={buttonColor}
          color="white"
          _hover={{ opacity: 0.9 }}
          fontSize="sm"
          px="6"
          py="4"
          me="4"
        >
          {buttonText}
        </Button>
      </Flex>
    </Flex>
  );
};

export default Banner;
