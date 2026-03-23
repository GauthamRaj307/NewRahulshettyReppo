import {Locator,Page} from '@playwright/test'

export class textbox
{

     readonly page : Page;
     readonly textbox1 : Locator;


     constructor(page : Page)
     {
          this.page = page;
          this.textbox1 =  page.getByRole('textbox', { name: 'Type to Select Countries' });
     }
}