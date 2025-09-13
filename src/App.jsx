import React, { createContext, useContext, useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Drawer,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Button,
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DeleteIcon from '@mui/icons-material/Delete';

// simple product dataset
const PRODUCTS = [
  { id: 'p1', name: 'Coil overs', price: 3500.5000, image: 'https://m.media-amazon.com/images/I/71uC+94CkvL.jpg' },
  { id: 'p2', name: 'subframe', price: 2500.4000, image: 'https://img.lazcdn.com/g/ff/kf/S9e2e082c327a493183fe3ae99a59a4e0t.jpg_720x720q80.jpg' },
  { id: 'p3', name: 'Sunroof', price: 25000.30000, image: 'https://www.edmunds.com/assets/m/cs/blt0253c1d71f1a7c81/6697f1dfd0c0ef4b63c56cf4/2010_GTI_1600_sunroof_open_1600.jpg' },
  { id: 'p4', name: 'shock ', price: 2000.2500, image: 'https://res.cloudinary.com/utiblog/image/upload/f_auto,q_auto/struts_embed.webp' },
];

const CartContext = createContext();
function useCart() { return useContext(CartContext); }

function CartProvider({ children }) {
  const [cart, setCart] = useState([]); // {productId, product, qty}

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => item.productId === product.id ? { ...item, qty: item.qty + 1 } : item);
      } else {
        return [...prev, { productId: product.id, product, qty: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const totalCount = cart.reduce((s, it) => s + it.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, totalCount }}>
      {children}
    </CartContext.Provider>
  );
}

function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <Card>
      <CardMedia component="img" height="140" image={product.image} alt={product.name} />
      <CardContent>
        <Typography variant="subtitle1">{product.name}</Typography>
        <Typography variant="body2" color="text.secondary">${product.price.toFixed(2)}</Typography>
      </CardContent>
      <CardActions>
        <Button size="small" variant="contained" onClick={() => addToCart(product)}>
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
}

function CartDrawer({ open, onClose }) {
  const { cart, removeFromCart } = useCart();
  const total = cart.reduce((s, it) => s + it.qty * it.product.price, 0);

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 360, p: 2 }}>
        <Typography variant="h6">Cart</Typography>
        <List>
          {cart.length === 0 && <Typography variant="body2" color="text.secondary">Cart is empty</Typography>}
          {cart.map(item => (
            <React.Fragment key={item.productId}>
              <ListItem
                secondaryAction={
                  <IconButton edge="end" onClick={() => removeFromCart(item.productId)} aria-label="remove">
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={`${item.product.name} x ${item.qty}`}
                  secondary={`$${(item.product.price * item.qty).toFixed(2)}`}
                />
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>

        <Box sx={{ mt: 2 }}>
          <Typography variant="subtitle1">Total: ${total.toFixed(2)}</Typography>
        </Box>
      </Box>
    </Drawer>
  );
}

export default function App() {
  const [openCart, setOpenCart] = useState(false);

  return (
    <CartProvider>
      <ShopUI openCart={openCart} setOpenCart={setOpenCart} />
    </CartProvider>
  );
}

function ShopUI({ openCart, setOpenCart }) {
  const { totalCount } = useCart();

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Simple Marketplace</Typography>
          <IconButton color="inherit" onClick={() => setOpenCart(true)} aria-label="cart">
            <Badge badgeContent={totalCount} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 3 }}>
        <Grid container spacing={2}>
          {PRODUCTS.map(p => (
            <Grid item xs={12} sm={6} md={4} key={p.id}>
              <ProductCard product={p} />
            </Grid>
          ))}
        </Grid>
      </Box>

      <CartDrawer open={openCart} onClose={() => setOpenCart(false)} />
    </Box>
  );
}
