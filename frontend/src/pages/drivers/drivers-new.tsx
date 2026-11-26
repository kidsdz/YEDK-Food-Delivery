import { mdiAccount, mdiChartTimelineVariant, mdiMail, mdiUpload } from '@mdi/js'
import Head from 'next/head'
import React, { ReactElement } from 'react'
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
import { SwitchField } from '../../components/SwitchField'

import { SelectField } from '../../components/SelectField'
import { SelectFieldMany } from "../../components/SelectFieldMany";
import {RichTextField} from "../../components/RichTextField";

import { create } from '../../stores/drivers/driversSlice'
import { useAppDispatch } from '../../stores/hooks'
import { useRouter } from 'next/router'
import moment from 'moment';

const initialValues = {
    
    
    
    
    
    
    
    
    
    
    
    
    
    user: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    status: 'pending_verification',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    availability: 'online',
    
    
    
    
    
    
    
    vehicle_type: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    vehicle_plate: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    verification_documents: [],
    
    
    
    
    
    
    current_latitude: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    current_longitude: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    rating_avg: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    rating_count: '',
    
    
    
    
    
    
    
    
    
    
    
}


const DriversNew = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()

    
    

  const handleSubmit = async (data) => {
    await dispatch(create(data))
    await router.push('/drivers/drivers-list')
  }
  return (
    <>
      <Head>
        <title>{getPageTitle('New Item')}</title>
      </Head>
      <SectionMain>
        <SectionTitleLineWithButton icon={mdiChartTimelineVariant} title="New Item" main>
        {''}
        </SectionTitleLineWithButton>
        <CardBox>
          <Formik
            initialValues={
                
                initialValues
                
            }
            onSubmit={(values) => handleSubmit(values)}
          >
            <Form>





















  <FormField label="User" labelFor="user">
      <Field name="user" id="user" component={SelectField} options={[]} itemRef={'users'}></Field>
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

DriversNew.getLayout = function getLayout(page: ReactElement) {
  return (
      <LayoutAuthenticated
        
          permission={'CREATE_DRIVERS'}
        
      >
          {page}
      </LayoutAuthenticated>
  )
}

export default DriversNew
