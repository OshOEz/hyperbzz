# Sources des scénarios météo

À garder avec les fichiers de ce dossier.

> Données météo : [Open-Meteo.com](https://open-meteo.com/), à partir des modèles de Météo-France, sous licence
> [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Chaque fichier est la réponse de l'API, telle quelle : 72 heures UTC, modèle `meteofrance_seamless`. Le jeu la lit
comme la vraie météo, par `parseOpenMeteo` (`commun/weather.ts`), et décale les dates. Tous ont été enregistrés le
2026-12-26, en un seul appel chacun.

| Fichier | Lieu | Maille | Dates | Maximum enregistré |
|---|---|---|---|---|
| `vent-de-face.json` | Lyon-Bron | 45,7 ; 4,9 | 2026-12-18 au 20 | Vent de 41,4 km/h, du sud |
| `tempete.json` | Lyon-Bron | 45,7 ; 4,9 | 2025-01-05 au 07 | Vent de 46,9 km/h, du sud ; rafales à 92,9 |
| `canicule.json` | Montélimar | 44,6 ; 4,7 | 2026-08-12 au 14 | 38,8 °C |
| `neige.json` | Paris-Montsouris | 48,8 ; 2,3 | 2026-01-06 au 08 | 0,7 cm de neige tombée en tout |
| `vent-de-dos.json` | Montélimar | 44,6 ; 4,7 | 2026-03-30 au 04-01 | Vent de 37,2 km/h, du nord |

Un modèle lisse les pointes : les stations ont mesuré davantage ces jours-là
([E4](../../docs/explorations/e4-meteo.md), sections 8 et 9). **La neige est le plus grand écart** : 10 cm mesurés au
sol à Paris, 0,7 cm tombés ici.

Adresse appelée pour `vent-de-face.json`, valable jusque vers le 2027-03-20 :

```
https://api.open-meteo.com/v1/forecast?latitude=45.7&longitude=4.9&hourly=temperature_2m,precipitation,snowfall,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,weather_code&models=meteofrance_seamless&start_date=2026-12-18&end_date=2026-12-20&timezone=UTC
```

Les quatre autres viennent de l'historique, qu'E4 n'avait pas réussi à joindre et qui a répondu cette fois ; seuls
`latitude`, `longitude`, `start_date` et `end_date` changent, selon le tableau :

```
https://historical-forecast-api.open-meteo.com/v1/forecast?latitude=45.7&longitude=4.9&start_date=2025-01-05&end_date=2025-01-07&hourly=temperature_2m,precipitation,snowfall,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,weather_code&models=meteofrance_seamless&timezone=UTC
```
