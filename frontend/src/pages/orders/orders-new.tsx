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

import { create } from '../../stores/orders/ordersSlice'
import { useAppDispatch } from '../../stores/hooks'
import { useRouter } from 'next/router'
import moment from 'moment';

const initialValues = {
    
    
    order_number: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    customer: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    restaurant: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    driver: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    delivery_address: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    order_status: 'placed',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    payment_method: 'cash_on_delivery',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    payment_status: 'unpaid',
    
    
    
    
    
    
    
    subtotal_amount: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    delivery_fee: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    commission_amount: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    total_amount: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    customer_note: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    estimated_prep_time_min: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    placed_at: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    accepted_at: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    picked_up_at: '',
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    delivered_at: '',
    
    
    
    
    
    
    
    
    
}


const OrdersNew = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()

    
    

  const handleSubmit = async (data) => {
    await dispatch(create(data))
    await router.push('/orders/orders-list')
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



  <FormField
      label="Ordernumber"
  >
      <Field
          name="order_number"
          placeholder="Ordernumber"
      />
  </FormField>













































  <FormField label="Customer" labelFor="customer">
      <Field name="customer" id="customer" component={SelectField} options={[]} itemRef={'users'}></Field>
  </FormField>



























  <FormField label="Restaurant" labelFor="restaurant">
      <Field name="restaurant" id="restaurant" component={SelectField} options={[]} itemRef={'restaurants'}></Field>
  </FormField>



























  <FormField label="Driver" labelFor="driver">
      <Field name="driver" id="driver" component={SelectField} options={[]} itemRef={'drivers'}></Field>
  </FormField>



























  <FormField label="Deliveryaddress" labelFor="delivery_address">
      <Field name="delivery_address" id="delivery_address" component={SelectField} options={[]} itemRef={'customer_addresses'}></Field>
  </FormField>























  <FormField label="Orderstatus" labelFor="order_status">
      <Field name="order_status" id="order_status" component="select">
      
        <option value="placed">placed</option>
      
        <option value="restaurant_accepted">restaurant_accepted</option>
      
        <option value="restaurant_rejected">restaurant_rejected</option>
      
        <option value="preparing">preparing</option>
      
        <option value="ready_for_pickup">ready_for_pickup</option>
      
        <option value="picked_up">picked_up</option>
      
        <option value="on_the_way">on_the_way</option>
      
        <option value="delivered">delivered</option>
      
        <option value="canceled">canceled</option>
      
      </Field>
  </FormField>



























  <FormField label="Paymentmethod" labelFor="payment_method">
      <Field name="payment_method" id="payment_method" component="select">
      
        <option value="cash_on_delivery">cash_on_delivery</option>
      
      </Field>
  </FormField>



























  <FormField label="Paymentstatus" labelFor="payment_status">
      <Field name="payment_status" id="payment_status" component="select">
      
        <option value="unpaid">unpaid</option>
      
        <option value="paid">paid</option>
      
      </Field>
  </FormField>



















    <FormField
        label="Subtotalamount"
    >
        <Field
            type="number"
            name="subtotal_amount"
            placeholder="Subtotalamount"
        />
    </FormField>



























    <FormField
        label="Deliveryfee"
    >
        <Field
            type="number"
            name="delivery_fee"
            placeholder="Deliveryfee"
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
        label="Totalamount"
    >
        <Field
            type="number"
            name="total_amount"
            placeholder="Totalamount"
        />
    </FormField>























    <FormField label="Customernote" hasTextareaHeight>
        <Field name="customer_note" as="textarea" placeholder="Customernote" />
    </FormField>































    <FormField
        label="Estimatedpreptime(min)"
    >
        <Field
            type="number"
            name="estimated_prep_time_min"
            placeholder="Estimatedpreptime(min)"
        />
    </FormField>































  <FormField
      label="Placedat"
  >
      <Field
          type="datetime-local"
          name="placed_at"
          placeholder="Placedat"
      />
  </FormField>



























  <FormField
      label="Acceptedat"
  >
      <Field
          type="datetime-local"
          name="accepted_at"
          placeholder="Acceptedat"
      />
  </FormField>



























  <FormField
      label="Pickedupat"
  >
      <Field
          type="datetime-local"
          name="picked_up_at"
          placeholder="Pickedupat"
      />
  </FormField>



























  <FormField
      label="Deliveredat"
  >
      <Field
          type="datetime-local"
          name="delivered_at"
          placeholder="Deliveredat"
      />
  </FormField>















              <BaseDivider />
              <BaseButtons>
                <BaseButton type="submit" color="info" label="Submit" />
                <BaseButton type="reset" color="info" outline label="Reset" />
                <BaseButton type='reset' color='danger' outline label='Cancel' onClick={() => router.push('/orders/orders-list')}/>
              </BaseButtons>
            </Form>
          </Formik>
        </CardBox>
      </SectionMain>
    </>
  )
}

OrdersNew.getLayout = function getLayout(page: ReactElement) {
  return (
      <LayoutAuthenticated
        
          permission={'CREATE_ORDERS'}
        
      >
          {page}
      </LayoutAuthenticated>
  )
}

export default OrdersNew
