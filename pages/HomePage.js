exports.HomePage = class HomePage {
   
    constructor(page) {
      this.page = page;
      this.productList= '//*[@id="tbodyid"]/div/div/div/h4/a';
      this.addToCartbtn='//a[normalize-space()="Add to cart"]';
      this.cart='#cartur'
     }

    //Method to add a specific product to cart
    async addProductToCart(productName) {
        const productList = await this.page.$$(this.productList);
         for (const product of productList) {
             if (productName === await product.textContent()) {
                await product.click()
                break;
                }
           }
           //Handling alert/dialog after clicking "Add to Cart"
          await this.page.on('dialog', async dialog=>{
            if(dialog.message().includes('added')){
            await dialog.accept(); 
           }
          })
          await this.page.locator(this.addToCartbtn).click(); 
    }
    
    //Methos to navigate to cart
    async gotoCart() {
        await this.page.locator(this.cart).click();
       }

}