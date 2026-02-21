import { View, Text, StyleSheet ,Image,ScrollView,FlatList,Pressable,TextInput,KeyboardAvoidingView} from "react-native"
import { useState } from "react"
import { Button } from 'heroui-native';


import { SafeAreaView } from "react-native-safe-area-context"


const data=[
    {title:"one", para:"this is one ",id:1},
     {title:"one", para:"this is one ",color:"red",id:2},
      {title:"one", para:"this is one ",color:"green",id:3},
       {title:"one", para:"this is one ",color:"white",id:4},
        {title:"one", para:"this is one ",color:"white",id:5},
         {title:"one", para:"this is one ",color:"white",id:6}
]

const Two = () => {
    const[num,setNumber]=useState<number>(0)
    return (
        <SafeAreaView style={styles.father}>
            <View style={styles.contanier}>
                <Text style={styles.text}>
                    welcome in page two
                </Text>
    <View className="flex-1 justify-center items-center bg-background text-white">
      <Button onPress={() => console.log('Pressed!')}>Get Started</Button>
    </View>


                <Image source={{uri:"https://www.anthropic.com/_next/image?url=https%3A%2F%2Fwww-cdn.anthropic.com%2Fimages%2F4zrzovbb%2Fwebsite%2F06b448dbf07818caf8ac1db37f0165bea8c9a410-2880x1620.png&w=3840&q=75"}} style={{width:100,height:100}} ></Image>
            </View>

<Text style={styles.text}>menu</Text>
            <ScrollView style={styles.s}  showsVerticalScrollIndicator={false} horizontal showsHorizontalScrollIndicator={false}>
             {data.map((e,i)=>{
                return(
                <View key={i} style={{backgroundColor:e.color,width:200}}>
                    <Text>{e.title}</Text>
                    <Text>{e.para}</Text>
                </View>
                )
             })}
                         

            </ScrollView>

            <FlatList horizontal data={data} keyExtractor={(e)=>e.id.toString()} renderItem={({item})=>(
                <View style={styles.item}>
                    <Text style={styles.text}>{item.title}</Text>
                </View>
            )}>

            </FlatList>

            <Text style={styles.text}>count is {num}</Text>

            <Pressable style={styles.btn} onPress={(()=>{
                console.log("press")
                setNumber(num+1)
            })}>
                <Text style={styles.text}>add</Text>
            </Pressable>


              <Pressable style={({ pressed }) =>[styles.btn,{backgroundColor:pressed?"darkblue":"blue"}]} onPress={(()=>{
                console.log("press")
                setNumber(num-1)
            })}>
                <Text style={styles.text}>cuts</Text>
            </Pressable>

            <TextInput placeholder="WRITE" style={styles.in}></TextInput>
            
        </SafeAreaView>

    )
}

const styles = StyleSheet.create({
    contanier: {
        // flex: 1,
        
    },
    text: {
        color: "white",
        fontSize:30
    },
    father: {
        flex: 1,
        // backgroundColor: "blue"
    },
    s:{
        
        backgroundColor:"blue",
        maxHeight:300,
        maxWidth:200,
        borderRadius:10
    },
    item: {
    padding: 20,
    // borderBottomWidth: 1,
    // borderBottomColor: "#ccc",
  },
  btn :{
    backgroundColor:"blue",
    padding:2,
    maxWidth:80,
    alignItems:"center",
    margin:10
  },
  in:{
    color:"black",
    backgroundColor:"white",
    borderRadius:10,
    padding:4
  }
})

export default Two
