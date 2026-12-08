
import { Injectable } from '@angular/core';

Injectable({
  providedIn: 'root',
});

export  type IpLookupResponse = {
  ip: string;
  country_name: string | null;
  region_name: string | null;
  city: string | null;
};
export type IpLookupError = {
  success: false;
  error: {
    code: number;
    type: string;
    info: string;
  };
};
