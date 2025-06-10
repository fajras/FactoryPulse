import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {PublicRoutingModule} from './public-routing.module';
import {AboutComponent} from './about/about.component';
import {BlogComponent} from './blog/blog.component';
import {ContactUsComponent} from './contact-us/contact-us.component';
import {HomeComponent} from './home/home.component';
import {PublicLayoutComponent} from './public-layout/public-layout.component';
import {FormsModule} from '@angular/forms';
import {DocumentManagementComponent} from '../admin/document-management/document-management.component';
import {TranslatePipe} from '@ngx-translate/core';
import {AdminModule} from '../admin/admin.module';

@NgModule({
  declarations: [
    AboutComponent,
    BlogComponent,
    ContactUsComponent,
    HomeComponent,
    PublicLayoutComponent,
    DocumentManagementComponent,
  ],
  imports: [
    CommonModule,
    PublicRoutingModule,
    FormsModule,
    TranslatePipe,
    AdminModule,
  ],
})
export class PublicModule {
}
