import { Component } from '@angular/core';
import {LocationDto} from '../../../models/LocationDto.model';
import {LocationService} from '../../../endpoints/location-endpoints/location.service';
@Component({
  selector: 'app-location-crud',
  templateUrl: './location-crud.component.html',
  styleUrl: './location-crud.component.css'
})
export class LocationCrudComponent {
  locationIDvar : number=0;
  countryvar : string = '';
  cityvar : string = '';
  postalCodevar : string = '';
  stateOrProvincevar : string = '';
  addressvar : string = '';

  isRead:boolean = false;
  arrayLocations:LocationDto[]=[];

  constructor(private locationService: LocationService) {
  }

  createRecord() {

    const locationDto: LocationDto =
      {
        locationID: this.locationIDvar,
        country: this.countryvar,
        city: this.cityvar,
        postalCode: this.postalCodevar,
        stateOrProvince: this.stateOrProvincevar,
        address: this.addressvar
    }
    this.locationService.createLocation(locationDto).subscribe({
      next: (response: LocationDto) => {
        console.log('Location CREATED:', response);
        window.alert('Location created!');
      },
      error: (error) => {
        console.error('Error creating location: ', error);
        window.alert('Error creating location!');
      }
    });
    this.isRead=false;
  }

   readRecord() {
     this.locationService.getLocations().subscribe({
       next: (response: LocationDto[]) => {
         console.log('Location gets:', response);
         this.arrayLocations=response;
       },
       error: (error) => {
         console.error('Error getting locations: ', error);
       }
     });
     this.isRead=true;

  }

   updateRecord() {
     const locationDto: LocationDto =
       {
         locationID: this.locationIDvar,
         country: this.countryvar,
         city: this.cityvar,
         postalCode: this.postalCodevar,
         stateOrProvince: this.stateOrProvincevar,
         address: this.addressvar
       }
     this.locationService.updateLocation(this.locationIDvar,locationDto).subscribe({
       next: () => {
         console.log('Location updated!');
         window.alert('Location updated!');
       },
       error: (error) => {
         console.error('Error updating location: ', error);
         window.alert('Error updating location!');
       }
     });
  }

   deleteRecord() {
     const locationDto: LocationDto =
       {
         locationID: this.locationIDvar,
         country: this.countryvar,
         city: this.cityvar,
         postalCode: this.postalCodevar,
         stateOrProvince: this.stateOrProvincevar,
         address: this.addressvar
       }
     this.locationService.deleteLocatoin(this.locationIDvar).subscribe({
       next: (response) => {
        console.log('Location deleted!')
         window.alert('Location deleted!');
       },
       error: (error) => {
         console.error('Error deleting location: ', error)
         window.alert('Error deleting location!');
       }
     });
     this.isRead=false;
  }



}
