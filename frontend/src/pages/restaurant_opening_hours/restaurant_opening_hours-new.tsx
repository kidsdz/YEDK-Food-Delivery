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

import { create } from '../../stores/restaurant_opening_hours/restaurant_opening_hoursSlice'
import { useAppDispatch } from '../../stores/hooks'
import { useRouter } from 'next/router'
import moment from 'moment';

const initialValues = {
    
    
    
    
    
    
    
    
    
    
    
    
    
    restaurant: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    day_of_week: 'monday',
    
    
    
    
    
    
    
    opens_at: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    closes_at: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    is_closed: false,
    
    
    
    
    
    
    
    
}


const Restaurant_opening_hoursNew = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()

    
    

  const handleSubmit = async (data) => {
    await dispatch(create(data))
    await router.push('/restaurant_opening_hours/restaurant_opening_hours-list')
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





















  <FormField label="Restaurant" labelFor="restaurant">
      <Field name="restaurant" id="restaurant" component={SelectField} options={[]} itemRef={'restaurants'}></Field>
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

Restaurant_opening_hoursNew.getLayout = function getLayout(page: ReactElement) {
  return (
      <LayoutAuthenticated
        
          permission={'CREATE_RESTAURANT_OPENING_HOURS'}
        
      >
          {page}
      </LayoutAuthenticated>
  )
}

export default Restaurant_opening_hoursNew
