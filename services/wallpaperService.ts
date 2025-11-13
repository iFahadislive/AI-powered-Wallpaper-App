import type { Wallpaper } from '../types';

// IMPORTANT: Using the user-provided Unsplash Access Key.
const UNSPLASH_ACCESS_KEY = 'lSubFnP35HswajNVReDVAzjLHQabufAtl8nbE1AdaCQ';
const API_BASE_URL = 'https://api.unsplash.com';

const commonHeaders = {
  Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`
};

export const fetchWallpapers = async (page: number, perPage: number): Promise<Wallpaper[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/photos?page=${page}&per_page=${perPage}&order_by=popular`, {
      headers: commonHeaders
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
    }
    const data: Wallpaper[] = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching wallpapers from Unsplash:", error);
    return [];
  }
};

export const searchWallpapers = async (query: string, page: number, perPage: number): Promise<Wallpaper[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/search/photos?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}`, {
      headers: commonHeaders
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
    }
    const data = await response.json();
    return data.results as Wallpaper[];
  } catch (error) {
    console.error("Error searching wallpapers on Unsplash:", error);
    return [];
  }
};