import * as migration_20260821_191931 from './20260821_191931';
import * as migration_20261024_083642_segments_select from './20261024_083642_segments_select';

export const migrations = [
  {
    up: migration_20260821_191931.up,
    down: migration_20260821_191931.down,
    name: '20260821_191931',
  },
  {
    up: migration_20261024_083642_segments_select.up,
    down: migration_20261024_083642_segments_select.down,
    name: '20261024_083642_segments_select'
  },
];
