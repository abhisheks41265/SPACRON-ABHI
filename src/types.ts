export interface ColorPalette {
  primary: string; // Brand dark green
  secondary: string; // Header spruce green
  bgStart: string; // Gradient start color
  bgEnd: string; // Gradient end color
  cardBg: string; // Outer frame / inner card base
  cardBorder: string;
  textColor: string;
  mutedText: string;
  buttonBg: string;
  buttonActiveBg: string;
  buttonText: string;
}

export interface DesignTheme {
  id: string;
  name: string;
  description: string;
  palette: ColorPalette;
}

export type TaskStatus = 'pending' | 'accepted' | 'picked_up' | 'in_transit' | 'completed' | 'declined';

export interface TaskItem {
  id: string;
  itemName: string;
  itemDescription: string;
  quantity: number;
  category: string;
  shopName: string;
  shopLocation: string;
  recipientName: string;
  deliveryLocation: string;
  reward: number; // Executor commission
  packageAmount: number; // Total cost inside package
  status: TaskStatus;
  coordinates: {
    shopX: number; // percentage coordinate on the simulated map
    shopY: number;
    deliveryX: number;
    deliveryY: number;
  };
  estMinutes: number;
}
