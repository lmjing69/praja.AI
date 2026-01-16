export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            grievances: {
                Row: {
                    id: string
                    created_at: string
                    description: string
                    category: string
                    priority: string
                    status: string
                    lat: number
                    lng: number
                    image_url: string | null
                    user_id: string | null
                    sentiment: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    description: string
                    category: string
                    priority: string
                    status?: string
                    lat: number
                    lng: number
                    image_url?: string | null
                    user_id?: string | null
                    sentiment?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    description?: string
                    category?: string
                    priority?: string
                    status?: string
                    lat?: number
                    lng?: number
                    image_url?: string | null
                    user_id?: string | null
                    sentiment?: string | null
                }
            }
        }
    }
}
