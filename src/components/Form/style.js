import {StyleSheet} from 'react-native' 
import ResultImc from './ResultImc';

const styles = StyleSheet.create({
    FormContext: {
        flex:1,
        backgroundColor:"#ffffff",
        alignItems:"stretch",
        borderTopLeftRadius:30,
        borderTopRightRadius:30,
        paddingTop:30,
    },    
   Form: {
        width:"100%",
        height:"auto",
   },
   FormLabel:{
    color:"#000000",
    fontSize:18,
    paddingLeft:20,
   },
   Input:{
    width:"90%",
    borderRadius:50,
    backgroundColor:"#f6f6f6",
    height:40,
    margin:12,
    paddingLeft:10,
   },
    ButtonCalculator: {
    borderRadius: 50,
    alignItems:"center",
    justifyContent:"center",
    width:"90%",
    backgroundColor:"#FF0043",
    paddingTop: 14,
    paddingBottom: 14,
    alignSelf: "center",
    marginTop: 30,
   },
    TextButtonCalculator: {
    fontSize: 20,
    color: "#ffffff",
   },
   errorMessage:{
    fontSize:12,
    color:"red",
    fontWeight:"bold",
    paddingLeft:20,
   },
   ExhibitionResultImc:{
    width:"100%",
    height:"50%",   
   },
   listImcs:{
    marginTop:20,
   },
  ResultImcItem:{
    fontSize:24,
    color:"red",
    height:50,
    textAlign: "center",
},
    TextResultItemList:{
        fontSize:16,
        color:"red",
        
    }


});

export default styles