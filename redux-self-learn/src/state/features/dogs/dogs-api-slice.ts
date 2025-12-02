import {createApi , fetchBaseQuery} from '@reduxjs/toolkit/query/react';

const DOGS_API ='live_Tlasg2ybXcwUyL7MuxiVQ111RYiqAzSF0GVfXcfgNuj8Zx1465txRzyFWfGskTfC';

interface Breed {
    id:string;
    name:string;
    image:{
        url:string;
    }
}

export const apiSlice = createApi({
    reducerPath:'api',
    //how are we going to fetch data
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://api.thedogapi.com/v1',
        prepareHeaders:(headers) => {
            headers.set('x-api-key', DOGS_API)
            return headers
        }
    }),

    endpoints(builder){
        return{
            fetchBreeds: builder.query<Breed[] , number|void>({
                query(limit =10){
                    return `/breeds?limit=${limit}`
                }
            })
        }
    }
})

export const {useFetchBreedsQuery} = apiSlice;




