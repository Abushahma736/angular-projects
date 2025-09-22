import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ReactiveFormComponent } from './reactive-form/reactive-form.component';

@NgModule({
  declarations: [
    AppComponent,
    ReactiveFormComponent,
    // other components auto-added by Angular CLI
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule   // 👈 import routing here
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
