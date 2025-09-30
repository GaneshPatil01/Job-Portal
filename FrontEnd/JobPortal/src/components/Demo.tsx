import { Slider } from '@mantine/core';

export default function Demo() {
  return (
    <Slider
      color="yellow"
      defaultValue={40}
      marks={[
        { value: 20, label: '20%' },
        { value: 50, label: '50%' },
        { value: 80, label: '80%' },
      ]}
    />
  );
}