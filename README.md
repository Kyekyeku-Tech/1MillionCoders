
## Products

10 demo gadgets are included in `script.js`:

| ID | Product | Price (₦) |
| --- | --- | --- |
| 1 | Wireless Earbuds | 15,000 |
| 2 | Smartwatch | 45,000 |
| 3 | Power Bank 20000mAh | 18,000 |
| 4 | Bluetooth Speaker | 22,000 |
| 5 | Wireless Mouse | 9,000 |
| 6 | Mechanical Keyboard | 28,000 |
| 7 | Gaming Headset | 25,000 |
| 8 | Phone Stand | 5,000 |
| 9 | USB-C Hub | 12,000 |
| 10 | Laptop Sleeve | 11,000 |

To use your own products, edit the `products` array in `script.js`. Make sure each product has a unique `id`, `name`, `price`, and `img`.

## How To Run

1. Download / clone this project
2. Make sure `index.html`, `style.css`, and `script.js` are in the same folder
3. Double-click `index.html` to open it in your browser
      - Or use VS Code Live Server for best results
4. No build step or backend needed

## How To Set Up Paystack

1. Go to https://dashboard.paystack.com and create a free account
2. Copy your **Test Public Key** (starts with `pk_test_...`)
3. Open `script.js` and replace this line:

```js
const PAYSTACK_KEY = "YOUR_PAYSTACK_PUBLIC_KEY_HERE";
