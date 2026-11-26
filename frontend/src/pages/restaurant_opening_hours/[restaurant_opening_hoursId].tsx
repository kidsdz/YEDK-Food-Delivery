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

import { update, fetch } from '../../stores/restaurant_opening_hours/restaurant_opening_hoursSlice'
import { useAppDispatch, useAppSelector } from '../../stores/hooks'
import { useRouter } from 'next/router'
import {saveFile} from "../../helpers/fileSaver";
import dataFormatter from '../../helpers/dataFormatter';
import ImageField from "../../components/ImageField";



const EditRestaurant_opening_hours = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const initVals = {
      
    

    

    

    

    

    

    

    

    

    

    

    
    restaurant: null,
    

    
    
    

    

    

    

    

    

    

    

    
    day_of_week: '',
    

    

    

    

    
    
    
    'opens_at': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    
    'closes_at': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    

    

    

    

    

    

    
    is_closed: false,
    

    

    

    

    

    

    
    
    
  }
  const [initialValues, setInitialValues] = useState(initVals)

  const { restaurant_opening_hours } = useAppSelector((state) => state.restaurant_opening_hours)
  

  const { restaurant_opening_hoursId } = router.query

  useEffect(() => {
    dispatch(fetch({ id: restaurant_opening_hoursId }))
  }, [restaurant_opening_hoursId])

  useEffect(() => {
    if (typeof restaurant_opening_hours === 'object') {
      setInitialValues(restaurant_opening_hours)
    }
  }, [restaurant_opening_hours])

  useEffect(() => {
      if (typeof restaurant_opening_hours === 'object') {

          const newInitialVal = {...initVals};

          Object.keys(initVals).forEach(el => newInitialVal[el] = (restaurant_opening_hours)[el])

          setInitialValues(newInitialVal);
      }
  }, [restaurant_opening_hours])

  const handleSubmit = async (data) => {
    await dispatch(update({ id: restaurant_opening_hoursId, data }))
    await router.push('/restaurant_opening_hours/restaurant_opening_hours-list')
  }

  return (
    <>
      <Head>
        <title>{getPageTitle('Edit restaurant_opening_hours')}</title>
      </Head>
      <SectionMain>
        <SectionTitleLineWithButton icon={mdiChartTimelineVariant} title={'Edit restaurant_opening_hours'} main>
        {''}
        </SectionTitleLineWithButton>
        <CardBox>
          <Formik
            enableReinitialize
            initialValues={initialValues}
            onSubmit={(values) => handleSubmit(values)}
          >
            <Form>


  

  

  

  

  

  

  

  

  

  
  
    <FormField label='Restaurant' labelFor='restaurant'>
        <Field
            name='restaurant'
            id='restaurant'
            component={SelectField}
            options={initialValues.restaurant}
            itemRef={'restaurants'}
      
        
      
        
      
        
      
        
      
        
            showField={'name'}
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        ></Field>
    </FormField>
    

  

  

    

  



  

  

  

  

  

  

  

  
    <FormField label="Dayofweek" labelFor="day_of_week">
        <Field name="day_of_week" id="day_of_week" component="select">
          
            <option value="monday">monday</option>
          
            <option value="tuesday">tuesday</option>
          
            <option value="wednesday">wednesday</option>
          
            <option value="thursday">thursday</option>
          
            <option value="friday">friday</option>
          
            <option value="saturday">saturday</option>
          
            <option value="sunday">sunday</option>
          
        </Field>
    </FormField>
  

  

  

  

    

  



  
    <FormField
        label="Opensat"
    >
        <Field
            name="opens_at"
            placeholder="Opensat"
        />
    </FormField>
  

  

  

  

  

  

  

  

  

  

  

    

  



  
    <FormField
        label="Closesat"
    >
        <Field
            name="closes_at"
            placeholder="Closesat"
        />
    </FormField>
  

  

  

  

  

  

  

  

  

  

  

    

  



  

  

  

  

  

  

  

  

  
    <FormField label='Isclosed' labelFor='is_closed'>
        <Field
            name='is_closed'
            id='is_closed'
            component={SwitchField}
        ></Field>
    </FormField>
  

  

  

    

  


  

              <BaseDivider />
              <BaseButtons>
                <BaseButton type="submit" color="info" label="Submit" />
                <BaseButton type="reset" color="info" outline label="Reset" />
                <BaseButton type='reset' color='danger' outline label='Cancel' onClick={() => router.push('/restaurant_opening_hours/restaurant_opening_hours-list')}/>
              </BaseButtons>
            </Form>
          </Formik>
        </CardBox>
      </SectionMain>
    </>
  )
}

EditRestaurant_opening_hours.getLayout = function getLayout(page: ReactElement) {
  return (
      <LayoutAuthenticated
        
          permission={'UPDATE_RESTAURANT_OPENING_HOURS'}
        
      >
          {page}
      </LayoutAuthenticated>
  )
}

export default EditRestaurant_opening_hours
