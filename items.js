const s = t => t.split("|");
const ITEMS = {
 Bar: {
  "Cups, Lids and Straws": s("12oz dabba|16oz dabba|22oz dabba|12oz double wall|Dome lids|Flat lids|Black lids|Big straw|Small straw"),
  "Milk and Cream": s("Fresh milk|Oat milk|Vivo whipping cream|Mascarpone cream|Pristine APC|Condensed milk"),
  "Coffee, Powders and Baking": s("Beans|Matcha powder|Frappe base|Dark chocolate powder|Cheesecake base|Cream cheese powder"),
  "Fruits, Jellies and Toppings": s("Lychees in can|Strawberries in can|Coconut jelly|Coffee jelly|Lady fingers|Milk chocolate chips|White chocolate chips|Oreo crumbs|Biscoff crumbs"),
  "Sauces and Spreads": s("Biscoff spread|Strawberry sauce|White chocolate sauce|Chocolate sauce|Caramel sauce"),
  "SS Syrups": s("SS raspberry syrup|SS blueberry syrup|SS strawberry syrup|SS peach syrup|SS french vanilla syrup|SS cane sugar syrup|SS white choco syrup|SS caramel syrup|SS cherry syrup|SS passion fruit syrup|SS mixed berries syrup|SS pistachio syrup|SS vanilla syrup|SS watermelon syrup"),
  "Milk Tea (MT)": s("Wintermelon syrup MT|Taro syrup MT|Hokkaido syrup MT|Okinawa syrup MT|Brown sugar syrup MT|Strawberry syrup MT|Dark choco powder MT|C&C powder MT|Milk essence powder MT|Matcha powder MT|Red velvet powder MT"),
  "Fruit Tea (FT)": s("Melon syrup FT|Green apple syrup FT|Mango syrup FT|Lemon syrup FT"),
  "Drinks": s("Sprite"),
  "Snacks": s("Pringles (102g) sour cream & onion|Pringles (102g) cheese|Pringles (102g) BBQ|Pringles (102g) original|Pringles (42g) sour cream & onion|Pringles (42g) original|Piknik thick cut|Piknik original|Piknik ketchup|Calbee honey butter (22g)|Calbee honey butter (60g)|Cheetos crunchy|Doritos nacho cheese|Lays BBQ|Lays classic|Lays seaweed|Lays sour cream|Ruffles cheddar")
 }
};
