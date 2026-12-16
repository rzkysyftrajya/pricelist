export type ServiceType = "full-day";

export interface Terms {
  include: string[];
  exclude: string[];
  rules: string[];
}

export interface City {
  id: string;
  name: string;
  slug: string;
  description: string;
  isActive: boolean;
  terms: Terms | null;
}

export interface Vehicle {
  id: string;
  name: string;
  category: string;
  image: string | null;
  description: string;
}

export interface CityPrice {
  id: string;
  cityId: string;
  vehicleId: string;
  /** null until the final Full Day price is supplied */
  price: number | null;
  serviceType: ServiceType;
  availability: boolean;
}
