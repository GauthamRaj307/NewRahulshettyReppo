import {test as base} from '@playwright/test'
import * as dotenv from 'dotenv';
import { textbox } from '../pages/textbox';

dotenv.config();

type myFixture=
{
     textboxObj : textbox;
}

export const test = base.extend<myFixture>
({
     textboxObj : async({page},use)=>
     {
          await use (new textbox(page));
     }
})

export {expect} from '@playwright/test'