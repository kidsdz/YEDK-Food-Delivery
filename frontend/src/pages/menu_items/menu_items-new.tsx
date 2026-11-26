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

import { create } from '../../stores/menu_items/menu_itemsSlice'
import { useAppDispatch } from '../../stores/hooks'
import { useRouter } from 'next/router'
import moment from 'moment';

const initialValues = {
    
    
    
    
    
    
    
    
    
    
    
    
    
    restaurant: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    category: '',
    
    
    
    
    name: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    name_ar: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    description: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    description_ar: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    photos: [],
    
    
    
    
    
    price: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    is_available: false,
    
    
    
    
    
    
    
    
    
    
    
    
    prep_time_min: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    sort_order: '',
    
    
    
    
    
    
    
    
    
    
    
}


const Menu_itemsNew = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()

    
    

  const handleSubmit = async (data) => {
    await dispatch(create(data))
    await router.push('/menu_items/menu_items-list')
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



























  <FormField label="Category" labelFor="category">
      <Field name="category" id="category" component={SelectField} options={[]} itemRef={'food_categories'}></Field>
  </FormField>









  <FormField
      label="Name(FR)"
  >
      <Field
          name="name"
          placeholder="Name(FR)"
      />
  </FormField>



























  <FormField
      label="Name(AR)"
  >
      <Field
          name="name_ar"
          placeholder="Name(AR)"
      />
  </FormField>





























    <FormField label="Description(FR)" hasTextareaHeight>
        <Field name="description" as="textarea" placeholder="Description(FR)" />
    </FormField>



























    <FormField label="Description(AR)" hasTextareaHeight>
        <Field name="description_ar" as="textarea" placeholder="Description(AR)" />
    </FormField>















































  <FormField>
      <Field
          label='Photos'
          color='info'
          icon={mdiUpload}
          path={'menu_items/photos'}
          name='photos'
          id='photos'
          schema={{
            size: undefined,
            formats: undefined,
          }}
          component={FormImagePicker}
      ></Field>
  </FormField>











    <FormField
        label="Price(DZD)"
    >
        <Field
            type="number"
            name="price"
            placeholder="Price(DZD)"
        />
    </FormField>





































  <FormField label='Isavailable' labelFor='is_available'>
      <Field
          name='is_available'
          id='is_available'
          component={SwitchField}
      ></Field>
  </FormField>

















    <FormField
        label="Preptime(min)"
    >
        <Field
            type="number"
            name="prep_time_min"
            placeholder="Preptime(min)"
        />
    </FormField>



























    <FormField
        label="Sortorder"
    >
        <Field
            type="number"
            name="sort_order"
            placeholder="Sortorder"
        />
    </FormField>



















              <BaseDivider />
              <BaseButtons>
                <BaseButton type="submit" color="info" label="Submit" />
                <BaseButton type="reset" color="info" outline label="Reset" />
                <BaseButton type='reset' color='danger' outline label='Cancel' onClick={() => router.push('/menu_items/menu_items-list')}/>
              </BaseButtons>
            </Form>
          </Formik>
        </CardBox>
      </SectionMain>
    </>
  )
}

Menu_itemsNew.getLayout = function getLayout(page: ReactElement) {
  return (
      <LayoutAuthenticated
        
          permission={'CREATE_MENU_ITEMS'}
        
      >
          {page}
      </LayoutAuthenticated>
  )
}

export default Menu_itemsNew
