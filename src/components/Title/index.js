import React from "react";
import { View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import styles from "./style"
export default function Title(){
    return(
      <View style={styles.boxTitle}>
            <ThemedText style={styles.textTitle}>
                ONEBITHEALTH!
            </ThemedText>
      </View>
    );
}