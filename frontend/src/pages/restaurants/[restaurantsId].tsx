import { mdiChartTimelineVariant, mdiUpload } from '@mdi/js'
import Head from 'next/head'
import React, { ReactElement, useEffect, useState } from 'react'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import dayjs from "dayjs";

import CardBox from '../../components/CardBox'
import LayoutAuthenticated from '../../layouts/Authenticated'
import SectionMain from '../../components/SectionMain'
import SectionTitleLineWithButton from '../../components/SectionTitleLineWithButton'
import { getPageTitle } from '../../config'

import { Field, Form, Formik } from 'formik'
import FormField from '../../components/FormField'
import BaseDivider from '../../components/BaseDivider'
import BaseButtons from '../../components/BaseButtons'
import BaseButton from '../../components/BaseButton'
import FormCheckRadio from '../../components/FormCheckRadio'
import FormCheckRadioGroup from '../../components/FormCheckRadioGroup'
import FormFilePicker from '../../components/FormFilePicker'
import FormImagePicker from '../../components/FormImagePicker'
import { SelectField } from "../../components/SelectField";
import { SelectFieldMany } from "../../components/SelectFieldMany";
import { SwitchField } from '../../components/SwitchField'
import {RichTextField} from "../../components/RichTextField";

import { update, fetch } from '../../stores/restaurants/restaurantsSlice'
import { useAppDispatch, useAppSelector } from '../../stores/hooks'
import { useRouter } from 'next/router'
import {saveFile} from "../../helpers/fileSaver";
import dataFormatter from '../../helpers/dataFormatter';
import ImageField from "../../components/ImageField";



const EditRestaurants = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const initVals = {
      
    
    'name': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    
    'name_ar': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    

    

    
    description: '',
    

    

    

    

    

    

    

    

    

    

    
    
    

    

    
    description_ar: '',
    

    

    

    

    

    

    

    

    

    

    
    
    

    

    

    

    

    

    

    

    

    

    
    logo: [],
    

    

    
    
    

    

    

    

    

    

    

    

    

    

    
    cover_photos: [],
    

    

    
    
    
    'phone': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    

    
    address_text: '',
    

    

    

    

    

    

    

    

    

    

    

    
    
    
    'latitude': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    
    'longitude': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    

    

    

    

    

    

    

    

    
    status: '',
    

    

    

    

    
    
    

    

    

    

    

    

    
    is_open_now: false,
    

    

    

    

    

    

    
    
    

    

    

    
    avg_prep_time_min: '',
    

    

    

    

    

    

    

    

    

    
    
    
    'min_order_amount': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    
    'delivery_fee_base': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    
    'commission_rate': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    
    'rating_avg': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    

    

    

    
    rating_count: '',
    

    

    

    

    

    

    

    

    

    
    
    

    

    

    

    

    

    

    

    

    

    

    
    owner: null,
    

    
    
    
  }
  const [initialValues, setInitialValues] = useState(initVals)

  const { restaurants } = useAppSelector((state) => state.restaurants)
  

  const { restaurantsId } = router.query

  useEffect(() => {
    dispatch(fetch({ id: restaurantsId }))
  }, [restaurantsId])

  useEffect(() => {
    if (typeof restaurants === 'object') {
      setInitialValues(restaurants)
    }
  }, [restaurants])

  useEffect(() => {
      if (typeof restaurants === 'object') {

          const newInitialVal = {...initVals};

          Object.keys(initVals).forEach(el => newInitialVal[el] = (restaurants)[el])

          setInitialValues(newInitialVal);
      }
  }, [restaurants])

  const handleSubmit = async (data) => {
    await dispatch(update({ id: restaurantsId, data }))
    await router.push('/restaurants/restaurants-list')
  }

  return (
    <>
      <Head>
        <title>{getPageTitle('Edit restaurants')}</title>
      </Head>
      <SectionMain>
        <SectionTitleLineWithButton icon={mdiChartTimelineVariant} title={'Edit restaurants'} main>
        {''}
        </SectionTitleLineWithButton>
        <CardBox>
          <Formik
            enableReinitialize
            initialValues={initialValues}
            onSubmit={(values) => handleSubmit(values)}
          >
            <Form>


  
    <FormField
        label="Restaurantname"
    >
        <Field
            name="name"
            placeholder="Restaurantname"
        />
    </FormField>
  

  

  

  

  

  

  

  

  

  

  

    

  



  
    <FormField
        label="Restaurantname(Arabic)"
    >
        <Field
            name="name_ar"
            placeholder="Restaurantname(Arabic)"
        />
    </FormField>
  

  

  

  

  

  

  

  

  

  

  

    

  



  

  

  
    <FormField label='Description' hasTextareaHeight>
        <Field
            name='description'
            id='description'
            component={RichTextField}
        ></Field>
    </FormField>
  

  

  

  

  

  

  

  

  

    

  



  

  

  
    <FormField label='Description(Arabic)' hasTextareaHeight>
        <Field
            name='description_ar'
            id='description_ar'
            component={RichTextField}
        ></Field>
    </FormField>
  

  

  

  

  

  

  

  

  

    

  



  

  

  

  

  

  

  

  

  

  

  

    
        <FormField>
            <Field
                label='Logo'
                color='info'
                icon={mdiUpload}
                path={'restaurants/logo'}
                name='logo'
                id='logo'
                schema={{
                    size: undefined,
                    formats: undefined,
                }}
                component={FormImagePicker}
            ></Field>
        </FormField>
    

  



  

  

  

  

  

  

  

  

  

  

  

    
        <FormField>
            <Field
                label='Coverphotos'
                color='info'
                icon={mdiUpload}
                path={'restaurants/cover_photos'}
                name='cover_photos'
                id='cover_photos'
                schema={{
                    size: undefined,
                    formats: undefined,
                }}
                component={FormImagePicker}
            ></Field>
        </FormField>
    

  



  
    <FormField
        label="Phone"
    >
        <Field
            name="phone"
            placeholder="Phone"
        />
    </FormField>
  

  

  

  

  

  

  

  

  

  

  

    

  



  

  
    <FormField label="Address" hasTextareaHeight>
        <Field name="address_text" as="textarea" placeholder="Address" />
    </FormField>
  

  

  

  

  

  

  

  

  

  

    

  



  

  

  

  
    <FormField
        label="Latitude"
    >
        <Field
            type="number"
            name="latitude"
            placeholder="Latitude"
        />
    </FormField>
  

  

  

  

  

  

  

  

    

  



  

  

  

  
    <FormField
        label="Longitude"
    >
        <Field
            type="number"
            name="longitude"
            placeholder="Longitude"
        />
    </FormField>
  

  

  

  

  

  

  

  

    

  



  

  

  

  

  

  

  

  
    <FormField label="Status" labelFor="status">
        <Field name="status" id="status" component="select">
          
            <option value="pending_verification">pending_verification</option>
          
            <option value="active">active</option>
          
            <option value="temporarily_closed">temporarily_closed</option>
          
            <option value="suspended">suspended</option>
          
        </Field>
    </FormField>
  

  

  

  

    

  



  

  

  

  

  

  

  

  

  
    <FormField label='Isopennow' labelFor='is_open_now'>
        <Field
            name='is_open_now'
            id='is_open_now'
            component={SwitchField}
        ></Field>
    </FormField>
  

  

  

    

  



  

  

  

  
    <FormField
        label="Averagepreptime(min)"
    >
        <Field
            type="number"
            name="avg_prep_time_min"
            placeholder="Averagepreptime(min)"
        />
    </FormField>
  

  

  

  

  

  

  

  

    

  



  

  

  

  
    <FormField
        label="Minimumorderamount"
    >
        <Field
            type="number"
            name="min_order_amount"
            placeholder="Minimumorderamount"
        />
    </FormField>
  

  

  

  

  

  

  

  

    

  



  

  

  

  
    <FormField
        label="Basedeliveryfee"
    >
        <Field
            type="number"
            name="delivery_fee_base"
            placeholder="Basedeliveryfee"
        />
    </FormField>
  

  

  

  

  

  

  

  

    

  



  

  

  

  
    <FormField
        label="Commissionrate"
    >
        <Field
            type="number"
            name="commission_rate"
            placeholder="Commissionrate"
        />
    </FormField>
  

  

  

  

  

  

  

  

    

  



  

  

  

  
    <FormField
        label="Ratingaverage"
    >
        <Field
            type="number"
            name="rating_avg"
            placeholder="Ratingaverage"
        />
    </FormField>
  

  

  

  

  

  

  

  

    

  



  

  

  

  
    <FormField
        label="Ratingcount"
    >
        <Field
            type="number"
            name="rating_count"
            placeholder="Ratingcount"
        />
    </FormField>
  

  

  

  

  

  

  

  

    

  



  

  

  

  

  

  

  

  

  

  
  
    <FormField label='Owner' labelFor='owner'>
        <Field
            name='owner'
            id='owner'
            component={SelectField}
            options={initialValues.owner}
            itemRef={'users'}
      
        
            showField={'firstName'}
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        ></Field>
    </FormField>
    

  

  

    

  


  

              <BaseDivider />
              <BaseButtons>
                <BaseButton type="submit" color="info" label="Submit" />
                <BaseButton type="reset" color="info" outline label="Reset" />
                <BaseButton type='reset' color='danger' outline label='Cancel' onClick={() => router.push('/restaurants/restaurants-list')}/>
              </BaseButtons>
            </Form>
          </Formik>
        </CardBox>
      </SectionMain>
    </>
  )
}

EditRestaurants.getLayout = function getLayout(page: ReactElement) {
  return (
      <LayoutAuthenticated
        
          permission={'UPDATE_RESTAURANTS'}
        
      >
          {page}
      </LayoutAuthenticated>
  )
}

export default EditRestaurants
