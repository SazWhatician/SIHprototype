const WEATHER_API_KEY = '92c5742e213e42a5730c4ac65d55ee8b';
const WEATHER_API_BASE = 'https://api.openweathermap.org/data/2.5';

export interface WeatherData {
  temperature: number;
  humidity: number;
  description: string;
  windSpeed: number;
  pressure: number;
  visibility: number;
  location: string;
  country: string;
  icon: string;
}

export interface WeatherForecast {
  date: string;
  temperature: {
    min: number;
    max: number;
  };
  humidity: number;
  description: string;
  icon: string;
  rainfall?: number;
}

export const fetchCurrentWeather = async (city: string): Promise<WeatherData> => {
  try {
    const response = await fetch(
      `${WEATHER_API_BASE}/weather?q=${encodeURIComponent(city)}&appid=${WEATHER_API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }
    
    const data = await response.json();
    
    return {
      temperature: Math.round(data.main.temp),
      humidity: data.main.humidity,
      description: data.weather[0].description,
      windSpeed: data.wind.speed,
      pressure: data.main.pressure,
      visibility: data.visibility / 1000, // Convert to km
      location: data.name,
      country: data.sys.country,
      icon: data.weather[0].icon,
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
};

export const fetchWeatherForecast = async (city: string): Promise<WeatherForecast[]> => {
  try {
    const response = await fetch(
      `${WEATHER_API_BASE}/forecast?q=${encodeURIComponent(city)}&appid=${WEATHER_API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch forecast data');
    }
    
    const data = await response.json();
    
    // Get next 5 days forecast (one per day)
    const forecasts: WeatherForecast[] = [];
    const processedDates = new Set<string>();
    
    for (const item of data.list) {
      const date = new Date(item.dt * 1000).toISOString().split('T')[0];
      
      if (!processedDates.has(date) && forecasts.length < 5) {
        forecasts.push({
          date,
          temperature: {
            min: Math.round(item.main.temp_min),
            max: Math.round(item.main.temp_max),
          },
          humidity: item.main.humidity,
          description: item.weather[0].description,
          icon: item.weather[0].icon,
          rainfall: item.rain?.['3h'] || 0,
        });
        processedDates.add(date);
      }
    }
    
    return forecasts;
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw error;
  }
};

// Popular cities in Odisha for easy selection with translations
export const odishaCitiesData = [
  { en: 'Bhubaneswar', od: 'ଭୁବନେଶ୍ୱର' },
  { en: 'Cuttack', od: 'କଟକ' },
  { en: 'Rourkela', od: 'ରାଉରକେଲା' },
  { en: 'Berhampur', od: 'ବ୍ରହ୍ମପୁର' },
  { en: 'Sambalpur', od: 'ସମ୍ବଲପୁର' },
  { en: 'Puri', od: 'ପୁରୀ' },
  { en: 'Balasore', od: 'ବାଲେଶ୍ୱର' },
  { en: 'Bhadrak', od: 'ଭଦ୍ରକ' },
  { en: 'Baripada', od: 'ବାରିପଦା' },
  { en: 'Jharsuguda', od: 'ଝାରସୁଗୁଡା' },
  { en: 'Jeypore', od: 'ଜୟପୁର' },
  { en: 'Barbil', od: 'ବାର୍ବିଲ' },
  { en: 'Kendujhar', od: 'କେନ୍ଦୁଝର' },
  { en: 'Rayagada', od: 'ରାୟଗଡା' },
  { en: 'Koraput', od: 'କୋରାପୁଟ' },
  { en: 'Angul', od: 'ଅଙ୍ଗୁଲ' },
  { en: 'Dhenkanal', od: 'ଢେଙ୍କାନାଳ' },
  { en: 'Khordha', od: 'ଖୋର୍ଦ୍ଧା' },
  { en: 'Nayagarh', od: 'ନୟାଗଡ଼' },
  { en: 'Bolangir', od: 'ବୋଲାଙ୍ଗୀର' }
];

export const odishaCities = odishaCitiesData.map(city => city.en);

export const cropTypesData = [
  { en: 'Rice', od: 'ଚାଉଳ' },
  { en: 'Wheat', od: 'ଗହମ' },
  { en: 'Maize', od: 'ମକା' },
  { en: 'Pulses', od: 'ଡାଲି' },
  { en: 'Sugarcane', od: 'ଆଖୁ' },
  { en: 'Cotton', od: 'କପାସ' },
  { en: 'Jute', od: 'ପଟ' },
  { en: 'Groundnut', od: 'ମୁଗଫଳି' },
  { en: 'Sunflower', od: 'ସୂର୍ଯ୍ୟମୁଖୀ' },
  { en: 'Mustard', od: 'ସୁରିଷ' },
  { en: 'Sesame', od: 'ତିଳ' },
  { en: 'Turmeric', od: 'ହଳଦୀ' },
  { en: 'Ginger', od: 'ଆଦା' },
  { en: 'Onion', od: 'ପିଆଜ' },
  { en: 'Tomato', od: 'ଲଙ୍କା' },
  { en: 'Potato', od: 'ଆଳୁ' },
  { en: 'Cabbage', od: 'ବନ୍ଧାକୋବି' },
  { en: 'Cauliflower', od: 'ଫୁଲକୋବି' },
  { en: 'Brinjal', od: 'ବାଇଗଣ' },
  { en: 'Okra', od: 'ଭେଣ୍ଡି' }
];