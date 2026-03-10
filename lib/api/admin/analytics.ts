import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export async function getAdminAnalytics(token: string): Promise<Record<string, any>> {
    const response = await axios.get(`${API_BASE}/api/admin/analytics`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
}