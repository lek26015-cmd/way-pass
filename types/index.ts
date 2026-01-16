export type Profile = {
    id: string;
    full_name: string | null;
    avatar_url: string | null;
    is_verified: boolean;
    rating: number;
};

export type Trip = {
    id: string;
    driver_id: string;
    origin: string;
    destination: string;
    departure_time: string;
    vehicle_type: 'sedan' | 'suv' | 'pickup';
    space_description: string | null;
    status: 'open' | 'full' | 'completed';
    car_photo_url?: string | null;
    license_plate?: string | null;
    created_at: string;
    // Joins
    driver?: Profile;
};

export type Booking = {
    id: string;
    trip_id: string;
    sender_id: string;
    item_name: string;
    item_photo_url: string | null;
    price_offered: number;
    status: 'pending' | 'accepted' | 'delivered';
    created_at: string;
};
