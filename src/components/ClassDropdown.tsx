import { StyleSheet } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { HERO_CLASSES, HeroClass } from '@/models/hero';

type Option = { label: string; value: HeroClass };

const OPTIONS: Option[] = HERO_CLASSES.map((cls) => ({ label: cls, value: cls }));

type Props = {
  value: HeroClass;
  onChange: (value: HeroClass) => void;
  onSound: () => void;
};

export default function ClassDropdown({ value, onChange, onSound }: Props) {
  return (
    <Dropdown
      data={OPTIONS}
      labelField="label"
      valueField="value"
      value={value}
      onChange={(item) => onChange(item.value)}
      onFocus={onSound}
      fontFamily="Jaro"
      style={styles.dropdown}
      containerStyle={styles.list}
      selectedTextStyle={styles.selectedText}
      itemTextStyle={styles.itemText}
      iconColor="burlywood"
      activeColor="#1a0d05"
    />
  );
};


const styles = StyleSheet.create({
  dropdown: {
    height: 46,
    paddingHorizontal: 16,
    borderColor: '#941a1a',
    borderWidth: 2,
    borderRadius: 12,
    backgroundColor: '#000000',
  },
  list: {
    borderColor: '#941a1a',
    borderWidth: 2,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#000000',
  },
  selectedText: {
    textAlign: 'center',
    fontSize: 24,
    color: 'burlywood',
  },
  itemText: {
    textAlign: 'center',
    fontSize: 24,
    color: 'burlywood',
  },
});
