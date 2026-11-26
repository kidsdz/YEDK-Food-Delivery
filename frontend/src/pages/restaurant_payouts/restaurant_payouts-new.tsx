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

import { create } from '../../stores/restaurant_payouts/restaurant_payoutsSlice'
import { useAppDispatch } from '../../stores/hooks'
import { useRouter } from 'next/router'
import moment from 'moment';

const initialValues = {
    
    
    
    
    
    
    
    
    
    
    
    
    
    restaurant: '',
    
    
    
    
    gross_sales_amount: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    commission_amount: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    net_payout_amount: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    status: 'pending',
    
    
    
    
    
    
    
    
    
    
    
    
    period_start: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    period_end: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    paid_at: '',
    
    
    
    
    
    
    
    
    
}


const Restaurant_payoutsNew = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()

    
    
    // get from url params
    const { dateRangeStart, dateRangeEnd } = router.query
    

  const handleSubmit = async (data) => {
    await dispatch(create(data))
    await router.push('/restaurant_payouts/restaurant_payouts-list')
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
                
                
                
                dateRangeStart && dateRangeEnd ?
                {
                    ...initialValues,
                    period_start: moment(dateRangeStart).format('YYYY-MM-DDTHH:mm'),
                    period_end: moment(dateRangeEnd).format('YYYY-MM-DDTHH:mm'),
                } : initialValues
                
            }
            onSubmit={(values) => handleSubmit(values)}
          >
            <Form>





















  <FormField label="Restaurant" labelFor="restaurant">
      <Field name="restaurant" id="restaurant" component={SelectField} options={[]} itemRef={'restaurants'}></Field>
  </FormField>















    <FormField
        label="Grosssalesamount"
    >
        <Field
            type="number"
            name="gross_sales_amount"
            placeholder="Grosssalesamount"
        />
    </FormField>



























    <FormField
        label="Commissionamount"
    >
        <Field
            type="number"
            name="commission_amount"
            placeholder="Commissionamount"
        />
    </FormField>



























    <FormField
        label="Netpayoutamount"
    >
        <Field
            type="number"
            name="net_payout_amount"
            placeholder="Netpayoutamount"
        />
    </FormField>



































  <FormField label="Status" labelFor="status">
      <Field name="status" id="status" component="select">
      
        <option value="pending">pending</option>
      
        <option value="paid">paid</option>
      
        <option value="canceled">canceled</option>
      
      </Field>
  </FormField>























  <FormField
      label="Periodstart"
  >
      <Field
          type="datetime-local"
          name="period_start"
          placeholder="Periodstart"
      />
  </FormField>



























  <FormField
      label="Periodend"
  >
      <Field
          type="datetime-local"
          name="period_end"
          placeholder="Periodend"
      />
  </FormField>



























  <FormField
      label="Paidat"
  >
      <Field
          type="datetime-local"
          name="paid_at"
          placeholder="Paidat"
      />
  </FormField>















              <BaseDivider />
              <BaseButtons>
                <BaseButton type="submit" color="info" label="Submit" />
                <BaseButton type="reset" color="info" outline label="Reset" />
                <BaseButton type='reset' color='danger' outline label='Cancel' onClick={() => router.push('/restaurant_payouts/restaurant_payouts-list')}/>
              </BaseButtons>
            </Form>
          </Formik>
        </CardBox>
      </SectionMain>
    </>
  )
}

Restaurant_payoutsNew.getLayout = function getLayout(page: ReactElement) {
  return (
      <LayoutAuthenticated
        
          permission={'CREATE_RESTAURANT_PAYOUTS'}
        
      >
          {page}
      </LayoutAuthenticated>
  )
}

export default Restaurant_payoutsNew
