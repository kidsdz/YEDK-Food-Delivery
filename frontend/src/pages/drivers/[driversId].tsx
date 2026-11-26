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

import { update, fetch } from '../../stores/drivers/driversSlice'
import { useAppDispatch, useAppSelector } from '../../stores/hooks'
import { useRouter } from 'next/router'
import {saveFile} from "../../helpers/fileSaver";
import dataFormatter from '../../helpers/dataFormatter';
import ImageField from "../../components/ImageField";



const EditDrivers = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const initVals = {
      
    

    

    

    

    

    

    

    

    

    

    

    
    user: null,
    

    
    
    

    

    

    

    

    

    

    

    
    status: '',
    

    

    

    

    
    
    

    

    

    

    

    

    

    

    
    availability: '',
    

    

    

    

    
    
    
    'vehicle_type': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    
    'vehicle_plate': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    

    

    

    

    

    

    

    

    

    
    verification_documents: [],
    

    

    

    
    
    
    'current_latitude': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    
    'current_longitude': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    
    'rating_avg': '',
    

    

    

    

    

    

    

    

    

    

    

    

    
    
    

    

    

    
    rating_count: '',
    

    

    

    

    

    

    

    

    

    
    
    
  }
  const [initialValues, setInitialValues] = useState(initVals)

  const { drivers } = useAppSelector((state) => state.drivers)
  

  const { driversId } = router.query

  useEffect(() => {
    dispatch(fetch({ id: driversId }))
  }, [driversId])

  useEffect(() => {
    if (typeof drivers === 'object') {
      setInitialValues(drivers)
    }
  }, [drivers])

  useEffect(() => {
      if (typeof drivers === 'object') {

          const newInitialVal = {...initVals};

          Object.keys(initVals).forEach(el => newInitialVal[el] = (drivers)[el])

          setInitialValues(newInitialVal);
      }
  }, [drivers])

  const handleSubmit = async (data) => {
    await dispatch(update({ id: driversId, data }))
    await router.push('/drivers/drivers-list')
  }

  return (
    <>
      <Head>
        <title>{getPageTitle('Edit drivers')}</title>
      </Head>
      <SectionMain>
        <SectionTitleLineWithButton icon={mdiChartTimelineVariant} title={'Edit drivers'} main>
        {''}
        </SectionTitleLineWithButton>
        <CardBox>
          <Formik
            enableReinitialize
            initialValues={initialValues}
            onSubmit={(values) => handleSubmit(values)}
          >
            <Form>


  

  

  

  

  

  

  

  

  

  
  
    <FormField label='User' labelFor='user'>
        <Field
            name='user'
            id='user'
            component={SelectField}
            options={initialValues.user}
            itemRef={'users'}
      
        
            showField={'firstName'}
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        
      
        ></Field>
    </FormField>
    

  

  

    

  



  

  

  

  

  

  

  

  
    <FormField label="Status" labelFor="status">
        <Field name="status" id="status" component="select">
          
            <option value="pending_verification">pending_verification</option>
          
            <option value="active">active</option>
          
            <option value="suspended">suspended</option>
          
        </Field>
    </FormField>
  

  

  

  

    

  



  

  

  

  

  

  

  

  
    <FormField label="Availability" labelFor="availability">
        <Field name="availability" id="availability" component="select">
          
            <option value="online">online</option>
          
            <option value="offline">offline</option>
          
        </Field>
    </FormField>
  

  

  

  

    

  



  
    <FormField
        label="Vehicletype"
    >
        <Field
            name="vehicle_type"
            placeholder="Vehicletype"
        />
    </FormField>
  

  

  

  

  

  

  

  

  

  

  

    

  



  
    <FormField
        label="Vehicleplate"
    >
        <Field
            name="vehicle_plate"
            placeholder="Vehicleplate"
        />
    </FormField>
  

  

  

  

  

  

  

  

  

  

  

    

  



  

  

  

  

  

  

  

  

  

  

  

    

  
        <FormField>
          <Field
            label='Verificationdocuments'
            color='info'
            icon={mdiUpload}
            path={'drivers/verification_documents'}
            name='verification_documents'
            id='verification_documents'
            schema={{
                size: undefined,
                formats: undefined,
            }}
            component={FormFilePicker}
          ></Field>
        </FormField>
  



  

  

  

  
    <FormField
        label="Currentlatitude"
    >
        <Field
            type="number"
            name="current_latitude"
            placeholder="Currentlatitude"
        />
    </FormField>
  

  

  

  

  

  

  

  

    

  



  

  

  

  
    <FormField
        label="Currentlongitude"
    >
        <Field
            type="number"
            name="current_longitude"
            placeholder="Currentlongitude"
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
  

  

  

  

  

  

  

  

    

  


  

              <BaseDivider />
              <BaseButtons>
                <BaseButton type="submit" color="info" label="Submit" />
                <BaseButton type="reset" color="info" outline label="Reset" />
                <BaseButton type='reset' color='danger' outline label='Cancel' onClick={() => router.push('/drivers/drivers-list')}/>
              </BaseButtons>
            </Form>
          </Formik>
        </CardBox>
      </SectionMain>
    </>
  )
}

EditDrivers.getLayout = function getLayout(page: ReactElement) {
  return (
      <LayoutAuthenticated
        
          permission={'UPDATE_DRIVERS'}
        
      >
          {page}
      </LayoutAuthenticated>
  )
}

export default EditDrivers
