export interface TaskInformation {
  // Task Information
  taskId: string;
  targetResponse: string;
  targetDate: string;
  engineer: string;
  workActivity: string;
  
  // Account Information
  account: string;
  noReference: string;
  caseType: string;
  servicePoint: string;
  woNo: string;
  woStatus: string;
  noHOAsset: string;
  engineerCode: string;
  description: string;
  
  // Merchant Information
  merchantName: string;
  merchantAddress: string;
  merchantCity: string;
  contactPIC: string;
  phone: string;
  
  // Terminal Information
  terminalType: string;
  product: string;
  serialNumber: string;
  status: string;
  notes: string;
  
  // Thermal Supply
  productType: string;
  productName: string;
  quantityStock: number;
  quantityRequest: number;
  assetLocation: string;
  
  // Features
  features: Feature[];
}

export interface Feature {
  bank: string;
  mid: string;
  tid: string;
  nominal: string;
  qr: number;
  transactionStatus: string;
}

