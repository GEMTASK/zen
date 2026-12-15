import { View, Text } from "..";

import styles from "./Table.module.css";

export default function Table() {
  return (
    <View as="table" className={styles.Table}>
      <thead>
        <tr>
          <th>
            <Text>Column 1</Text>
          </th>
          <th>
            <Text>Column 2</Text>
          </th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <Text>Column 1 data 1 data 1 data 1 data 1 data 1 data 1 data</Text>
          </td>
          <td>
            <Text>Column 2 data 2 data 2 data 2 data 2 data 2 data 2 data</Text>
          </td>
        </tr>
      </tbody>
    </View>
  );
}
