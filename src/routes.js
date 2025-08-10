import React from 'react';

import { Icon } from '@chakra-ui/react';
import {
  MdBarChart,
  MdPerson,
  MdHome,
  MdHorizontalSplit,
  MdOutlineShoppingCart,
  MdApps,
  MdMap,
  MdOutlineAirportShuttle,
  MdOutlineAssignment,
  MdOutlineBallot,
  MdOutlineAutoAwesomeMosaic,
  MdOutlineBento,
} from 'react-icons/md';

// Admin Imports
import MainDashboard from 'views/admin/default';
import NFTMarketplace from 'views/admin/marketplace';
import Profile from 'views/admin/profile';
import DataTables from 'views/admin/dataTables';
import Drivers from 'views/admin/drivers';
import DeliveryMap from 'views/admin/deliveryMap';
import Orders from 'views/admin/orders';
import Products from 'views/admin/products';
import Categories from 'views/admin/categories';
import HeroSlider from 'views/admin/heroSlider';
import OfferSlider from 'views/admin/offerSlider';
import CategorySlider from 'views/admin/categorySlider';
import RTL from 'views/admin/rtl';

// Auth Imports
import SignInCentered from 'views/auth/signIn';

const routes = [
  {
    name: 'Main Dashboard',
    layout: '/admin',
    path: '/default',
    icon: <Icon as={MdHome} width="20px" height="20px" color="inherit" />,
    component: <MainDashboard />,
  },
  {
    name: 'Hero Slider',
    layout: '/admin',
    path: '/hero-slider',
    icon: (
      <Icon
        as={MdHorizontalSplit}
        width="20px"
        height="20px"
        color="inherit"
      />
    ),
    component: <HeroSlider />,
    secondary: true,
  },
  {
    name: 'Offer Slider',
    layout: '/admin',
    path: '/offer-slider',
    icon: (
      <Icon
        as={MdOutlineBento}
        width="20px"
        height="20px"
        color="inherit"
      />
    ),
    component: <OfferSlider />,
  },
  {
    name: 'Product Slider',
    layout: '/admin',
    path: '/categories-slider',
    icon: (
      <Icon
        as={MdOutlineAutoAwesomeMosaic}
        width="20px"
        height="20px"
        color="inherit"
      />
    ),
    component: <CategorySlider />,
  },
  {
    name: 'Categories',
    layout: '/admin',
    path: '/categories-list',
    icon: (
      <Icon
        as={MdApps}
        width="20px"
        height="20px"
        color="inherit"
      />
    ),
    component: <Categories />,
  },
  {
    name: 'Products',
    layout: '/admin',
    path: '/products-list',
    icon: (
      <Icon
        as={MdOutlineBallot}
        width="20px"
        height="20px"
        color="inherit"
      />
    ),
    component: <Products />,
  },
  {
    name: 'Orders',
    layout: '/admin',
    path: '/orders-list',
    icon: (
      <Icon
        as={MdOutlineAssignment}
        width="20px"
        height="20px"
        color="inherit"
      />
    ),
    component: <Orders />,
  },
  {
    name: 'Drivers',
    layout: '/admin',
    path: '/driver-list',
    icon: (
      <Icon
        as={MdOutlineAirportShuttle}
        width="20px"
        height="20px"
        color="inherit"
      />
    ),
    component: <Drivers />,
  },
  {
    name: 'Delivery Map',
    layout: '/admin',
    path: '/delivery-map',
    icon: (
      <Icon
        as={MdMap}
        width="20px"
        height="20px"
        color="inherit"
      />
    ),
    component: <DeliveryMap />,
  },
  {
    name: 'Sign Out',
    layout: '/auth',
    icon: <Icon as={MdBarChart} width="20px" height="20px" color="inherit" />,
    path: '/sign-in',
    component: <SignInCentered />,
  },
  // {
  //   name: 'Profile',
  //   layout: '/admin',
  //   path: '/profile',
  //   icon: <Icon as={MdPerson} width="20px" height="20px" color="inherit" />,
  //   component: <Profile />,
  // },
];

export default routes;
