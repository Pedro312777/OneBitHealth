import React, { useState } from "react";
import {TextInput, 
        View, 
        TouchableOpacity,
        Vibration,
        Pressable,
        Keyboard,
        FlatList,
} from "react-native";
import { ThemedText } from "@/components/themed-text";
import styles from './style' ;
import ResultImc from "./ResultImc";



export default function Form(){

    const[height, setHeight]= useState(null)
    const[weight,setWeight]= useState(null)
    const[messageImc, setMessageImc]= useState("Preencha o peso e a altura")
    const[imc, setImc]= useState(null)
    const[textButton, setTextButton]= useState("Calcular")
    const[errorMessage, setErrorMessage] = useState(null)
    const[imcList, setImcList] = useState([])

    function imcCalculator(){
    let heightFormat = height.replace(",", ".")
    let totalImc = ((parseFloat(weight) / (parseFloat(heightFormat) * parseFloat(heightFormat))).toFixed(2))
    setImcList ((arr) => [...arr, {id: new Date().getTime(), imc:totalImc}])
    setImc(totalImc)
}

   function verificationImc(){
        if(!weight || !height){
            Vibration.vibrate()
            setErrorMessage("campo obrigatório*")
            return false;
        }
        return true;
    }

    function validationImc(){
        
        console.log(imcList)
        if(imc !== null){
            setImc(null)
            setHeight("")
            setWeight("")
            setMessageImc("Preencha o peso e a altura")
            setTextButton("Calcular")
            setErrorMessage(null)
            return
        }

    
        if(!verificationImc()){
            return
        }

    
        imcCalculator()
        setHeight("")
        setWeight("")
        setMessageImc("Seu Imc é igual:")
        setTextButton("Calcular Novamente")
        setErrorMessage(null)
    }
    
    return(
    <View style={styles.FormContext}>
        {imc == null ?
        <Pressable onPress={Keyboard.dismiss} style={styles.Form}>
            <ThemedText style={styles.FormLabel}>Altura</ThemedText> 
            <ThemedText style={styles.errorMessage}>{errorMessage}</ThemedText> 
            <TextInput 
            style={styles.Input} 
            onChangeText={setHeight} 
            value={height} placeholder="Ex: 1.75" 
            keyboardType="numeric"></TextInput>

            <ThemedText style={styles.FormLabel}>Peso</ThemedText> 
            <ThemedText style={styles.errorMessage}>{errorMessage}</ThemedText> 
            <TextInput 
            style={styles.Input} 
            onChangeText={setWeight} 
            value={weight} placeholder="Ex: 75.365" 
            keyboardType="numeric"></TextInput>
           <TouchableOpacity 
            style={styles.ButtonCalculator} 
            onPress={validationImc}
> 

            <ThemedText style={styles.TextButtonCalculator}>{textButton}</ThemedText> 
            </TouchableOpacity>
        </Pressable>
      :
    <View style={styles.ExhibitionResultImc}>
            <ResultImc messageResultImc={messageImc} resultImc={imc}></ResultImc>
            <TouchableOpacity 
            style={styles.ButtonCalculator} 
            onPress={validationImc}
> 

        <ThemedText style={styles.TextButtonCalculator}>{textButton}</ThemedText> 
        </TouchableOpacity>
    
    </View>
    }
        <FlatList
        style={styles.listImcs} 
        contentContainerStyle={{ alignItems: "center" }}
        data={[...imcList].reverse()}
        renderItem={({item}) =>{
            return(
                <ThemedText style={styles.ResultImcItem}>
                    <ThemedText style={styles.TextResultItemList}>Resultado IMC = </ThemedText>
                    {item.imc}
                </ThemedText>
            )
        }}
        keyExtractor={(item) => item.id.toString()}
        >
        

        </FlatList>
    </View>
    );
}