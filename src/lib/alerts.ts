import type { AlertItem } from '@/components/AlertCard';
import type { WeatherData, ForecastDay, FloodRisk } from '@/lib/weather';
import {
  CloudRain,
  Waves,
  Construction,
  Cloud,
  Wind,
  ShieldCheck,
  AlertTriangle,
  Droplets,
  Info,
  type LucideIcon,
} from 'lucide-react';

function makeAlert(
  id: string,
  level: AlertItem['level'],
  title: string,
  message: string,
  icon?: LucideIcon
): AlertItem {
  return { id, level, title, message, icon };
}

export function generateAlerts(
  weather: WeatherData | null,
  forecast: ForecastDay[] | null,
  risk: FloodRisk | null
): AlertItem[] {
  if (!weather || !risk) {
    return [
      makeAlert(
        'info-stay-updated',
        'info',
        'Stay Updated',
        'Weather data is loading. Please check back shortly for the latest flood alerts for your area.',
        Info
      ),
    ];
  }

  const alerts: AlertItem[] = [];
  const todayRain = weather.rainfall;
  const tomorrowRain = forecast?.[1]?.precipitation ?? 0;
  const isHeavyRainCode = [65, 67, 82, 95, 96, 99].includes(weather.weatherCode);
  const isThunderstorm = [95, 96, 99].includes(weather.weatherCode);
  const windSpeed = weather.windSpeed;

  if (risk.level === 'low') {
    alerts.push(
      makeAlert(
        'low-no-warning',
        'info',
        'No Flood Warning',
        'Current weather conditions are stable. No significant flood risk is expected for your area at this time.',
        ShieldCheck
      )
    );
    alerts.push(
      makeAlert(
        'low-weather-normal',
        'info',
        'Weather Normal',
        `Conditions are normal with ${weather.weatherDescription.toLowerCase()}. Temperature is ${weather.temperature}°C with ${weather.humidity}% humidity.`,
        Cloud
      )
    );
    alerts.push(
      makeAlert(
        'low-stay-updated',
        'info',
        'Stay Updated',
        'Continue to monitor weather updates through official channels, especially during monsoon season.',
        Info
      )
    );
    return alerts;
  }

  if (risk.level === 'moderate') {
    alerts.push(
      makeAlert(
        'mod-rain-advisory',
        'caution',
        'Heavy Rain Advisory',
        `Moderate rainfall is expected in your area${todayRain > 0 ? ` (currently ${todayRain}mm)` : ''}. Stay informed about weather updates and avoid unnecessary travel through low-lying areas.`,
        CloudRain
      )
    );
    alerts.push(
      makeAlert(
        'mod-waterlogging',
        'caution',
        'Waterlogging Possible',
        'Low-lying areas and roads may experience waterlogging. Avoid areas prone to flooding and keep your emergency kit ready.',
        Droplets
      )
    );
    if (tomorrowRain > 8) {
      alerts.push(
        makeAlert(
          'mod-tomorrow-rain',
          'caution',
          'Rain Forecast Tomorrow',
          `${tomorrowRain}mm of rainfall is forecast for tomorrow. Prepare accordingly and secure outdoor items.`,
          CloudRain
        )
      );
    }
    if (windSpeed >= 30) {
      alerts.push(
        makeAlert(
          'mod-wind',
          'info',
          'Wind Advisory',
          `Wind speeds of ${windSpeed} km/h are expected. Secure loose outdoor objects and stay indoors if conditions worsen.`,
          Wind
        )
      );
    }
    alerts.push(
      makeAlert(
        'mod-stay-alert',
        'info',
        'Stay Alert',
        'Monitor local news and official advisories. Be prepared to move to higher ground if conditions worsen.',
        Info
      )
    );
    return alerts;
  }

  // High risk
  alerts.push(
    makeAlert(
      'high-flash-flood',
      'warning',
      'Flash Flood Warning',
      'Heavy rainfall is occurring or imminent. Flash flooding is possible. Move to higher ground immediately and avoid low-lying areas.',
      AlertTriangle
    )
  );
  alerts.push(
    makeAlert(
      'high-river-overflow',
      'warning',
      'River Overflow Warning',
      'River water levels may rise above the warning mark. Communities near riverbanks should evacuate to safe shelters immediately.',
      Waves
    )
  );
  alerts.push(
    makeAlert(
      'high-evacuation',
      'warning',
      'Evacuation Advisory',
      'Residents in flood-prone areas are advised to evacuate to the nearest relief camp. Take your emergency kit and important documents with you.',
      ShieldCheck
    )
  );
  alerts.push(
    makeAlert(
      'high-road-closure',
      'caution',
      'Road Closures Expected',
      'Multiple roads may become impassable due to flooding. Avoid all unnecessary travel. Do not drive through flooded roads under any circumstances.',
      Construction
    )
  );
  if (isThunderstorm) {
    alerts.push(
      makeAlert(
        'high-thunderstorm',
        'warning',
        'Thunderstorm Alert',
        'Thunderstorms with heavy rain are active in your area. Stay indoors, away from windows, and avoid using electrical appliances.',
        CloudRain
      )
    );
  }
  alerts.push(
    makeAlert(
      'high-emergency',
      'warning',
      'Emergency Alert',
      'Call 1070 (Disaster Management Authority) if you need rescue or evacuation assistance. Keep emergency contacts saved and your phone charged.',
      AlertTriangle
    )
  );
  return alerts;
}
