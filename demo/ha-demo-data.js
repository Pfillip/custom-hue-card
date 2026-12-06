// Entities copied from https://demo.home-assistant.io (2026-12-06), as the real frontend reports them:
// [state, attributes, formatEntityState(), formatEntityName(), entity area, device area, entity_category]
// The demo leaves hass.areas empty; rooms come only from devices.
window.HA_DEMO_DATA = {
  'sensor.fridge_temperature': ['21.4', { friendly_name: 'Fridge temperature', unit_of_measurement: '°C', device_class: 'temperature' }, '21,4 °C', 'Fridge temperature', null, 'kitchen', null],
  'sensor.fridge_battery': ['92', { friendly_name: 'Fridge battery', unit_of_measurement: '%', device_class: 'battery' }, '92 %', 'Fridge battery', null, 'kitchen', null],
  'light.kitchen_ceiling': ['on', { friendly_name: 'Kitchen ceiling', supported_color_modes: ['color_temp'], color_mode: 'color_temp', brightness: 204 }, 'Ein', 'Kitchen ceiling', null, 'kitchen', null],
  'light.dining_room': ['on', { friendly_name: 'Dining room dimmer', supported_color_modes: ['brightness'], color_mode: 'brightness', brightness: 128 }, 'Ein', 'Dining room dimmer', null, 'none', null],
  'light.hallway': ['off', { friendly_name: 'Hallway switch', supported_color_modes: ['onoff'] }, 'Aus', 'Hallway switch', null, 'entrance', null],
  'light.porch': ['off', { friendly_name: 'Porch light', supported_color_modes: ['hs'] }, 'Aus', 'Porch light', null, 'none', null],
  'switch.tv_plug': ['unavailable', { friendly_name: 'TV plug' }, 'Nicht verfügbar', 'TV plug', null, 'living_room', null],
  'sensor.kitchen_switch_battery': ['78', { friendly_name: 'Kitchen switch battery', unit_of_measurement: '%', device_class: 'battery' }, '78 %', 'Kitchen switch battery', null, 'kitchen', null],
  'light.floor_lamp': ['on', { friendly_name: 'Floor lamp', supported_color_modes: ['color_temp', 'xy'], color_mode: 'color_temp', brightness: 178, color_temp_kelvin: 2583, min_color_temp_kelvin: 2000, max_color_temp_kelvin: 6535, hs_color: [28.664, 69.597], rgb_color: [255, 162, 77], supported_features: 44, icon: 'mdi:floor-lamp' }, 'Ein', 'Floor lamp', null, null, null]
};
