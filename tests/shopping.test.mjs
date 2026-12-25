import {test,beforeEach} from 'node:test';
import assert from 'node:assert/strict';
import {useCartStore} from '../src/lib/store/cartStore.js';
import {useWishlistStore} from '../src/lib/store/wishlistStore.js';

const cart = useCartStore.getState;
const wishlist = useWishlistStore.getState;
const shirt = {id:'shirt',basePrice:500,images:['shirt.png'],name:'Shirt'};
const black = {name:'Black'};
beforeEach(() => {cart().clearCart(); useWishlistStore.setState({items:[]});});

test('empty bag has no shipping charge', () => assert.equal(cart().getTotal(),0));
test('matching variants merge and other sizes stay separate', () => {
  for (const size of ['S','S','L']) cart().addItem(shirt,size,black);
  assert.deepEqual(cart().items.map(item=>item.quantity),[2,1]);
});
test('discount is applied to each item', () => {
  cart().addItem({...shirt,discountPercent:20},'M',black,2);
  assert.equal(cart().getSubtotal(),800);
});
test('shipping is free at exactly 999 rupees', () => {
  cart().addItem({...shirt,basePrice:999},'M',black);
  assert.equal(cart().getTotal(),999);
});
test('shipping updates after quantity change', () => {
  cart().addItem(shirt,'S',black);
  assert.equal(cart().getTotal(),599);
  cart().updateQuantity(cart().items[0].id,2);
  assert.equal(cart().getTotal(),1000);
});
test('toggling a saved product twice removes it', () => {
  wishlist().toggleItem(shirt);
  assert.ok(wishlist().isInWishlist(shirt.id));
  wishlist().toggleItem(shirt);
  assert.equal(wishlist().getCount(),0);
});
