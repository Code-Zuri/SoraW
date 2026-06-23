import AsyncStorage from '@react-native-async-storage/async-storage';import {ActivityRecord} from '../types/activity';
const KEY='WEATHER_RECORDS';
export async function getRecords():Promise<ActivityRecord[]>{try{const raw=await AsyncStorage.getItem(KEY);return raw?JSON.parse(raw):[]}catch{return[]}}
export async function saveRecord(r:ActivityRecord){const data=await getRecords();await AsyncStorage.setItem(KEY,JSON.stringify([r,...data]));}
export async function deleteRecord(id:string){const data=await getRecords();await AsyncStorage.setItem(KEY,JSON.stringify(data.filter(x=>x.id!==id)));}
export async function seedRecords(records:ActivityRecord[]){const data=await getRecords();if(!data.length)await AsyncStorage.setItem(KEY,JSON.stringify(records));}
