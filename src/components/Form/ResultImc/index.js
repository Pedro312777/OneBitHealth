import React from "react";
import { View, TouchableOpacity, Share} from "react-native";
import { ThemedText } from "@/components/themed-text";
import styles from "./style"

export default function ResultImc(props){

  const onShare = async () =>{
    const result = await Share.share({
      message:"Meu imc hoje é: " + props.resultImc
    })
  }
    return(
      <View style={styles.contextImc}>
      <View style={styles.BoxSharedButton}>
        <ThemedText style={styles.Information}>{props.messageResultImc}</ThemedText>
        <ThemedText style={styles.NumberImc}>{props.resultImc}</ThemedText>
        <TouchableOpacity 
        onPress={onShare}
        style={styles.Shared}>     
        <ThemedText style={styles.SharedText}>Share</ThemedText>
        </TouchableOpacity>
      </View>
      <View style={styles.ResultImc}>       
      </View>
      </View>
    );
}