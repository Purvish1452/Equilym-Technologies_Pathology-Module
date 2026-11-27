import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TestMasterComponent } from './test-master/test-master.component';
import { TestOrderComponent } from './test-order/test-order.component';
import { ResultEntryComponent } from './result-entry/result-entry.component';

@NgModule({
  declarations: [
    AppComponent,
    TestMasterComponent,
    TestOrderComponent,
    ResultEntryComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
