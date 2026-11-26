import React, { ReactElement, useEffect } from 'react';
import Head from 'next/head'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import dayjs from "dayjs";
import {useAppDispatch, useAppSelector} from "../../stores/hooks";
import {useRouter} from "next/router";
import { fetch } from '../../stores/restaurants/restaurantsSlice'
import {saveFile} from "../../helpers/fileSaver";
import dataFormatter from '../../helpers/dataFormatter';
import ImageField from "../../components/ImageField";
import LayoutAuthenticated from "../../layouts/Authenticated";
import {getPageTitle} from "../../config";
import SectionTitleLineWithButton from "../../components/SectionTitleLineWithButton";
import SectionMain from "../../components/SectionMain";
import CardBox from "../../components/CardBox";
import BaseButton from "../../components/BaseButton";
import BaseDivider from "../../components/BaseDivider";
import {mdiChartTimelineVariant} from "@mdi/js";
import {SwitchField} from "../../components/SwitchField";
import FormField from "../../components/FormField";


const RestaurantsView = () => {
    const router = useRouter()
    const dispatch = useAppDispatch()
    const { restaurants } = useAppSelector((state) => state.restaurants)
    

    const { id } = router.query;
    
    function removeLastCharacter(str) {
      console.log(str,`str`)
      return str.slice(0, -1);
    }

    useEffect(() => {
        dispatch(fetch({ id }));
    }, [dispatch, id]);


    return (
      <>
          <Head>
              <title>{getPageTitle('View restaurants')}</title>
          </Head>
          <SectionMain>
            <SectionTitleLineWithButton icon={mdiChartTimelineVariant} title={removeLastCharacter('View restaurants')} main>
                <BaseButton
                  color='info'
                  label='Edit'
                  href={`/restaurants/restaurants-edit/?id=${id}`}
                />
            </SectionTitleLineWithButton>
            <CardBox>
            

              
                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Restaurantname</p>
                    <p>{restaurants?.name}</p>
                </div>
              

              

              

              

              

              

              

              

              

              

              

              

              
              

              
                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Restaurantname(Arabic)</p>
                    <p>{restaurants?.name_ar}</p>
                </div>
              

              

              

              

              

              

              

              

              

              

              

              

              
              

              

              

              
                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>Description</p>
                  {restaurants.description
                    ? <p dangerouslySetInnerHTML={{__html: restaurants.description}}/>
                    : <p>No data</p>
                  }
                </div>
              

              

              

              

              

              

              

              

              

              

              
              

              

              

              
                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>Description(Arabic)</p>
                  {restaurants.description_ar
                    ? <p dangerouslySetInnerHTML={{__html: restaurants.description_ar}}/>
                    : <p>No data</p>
                  }
                </div>
              

              

              

              

              

              

              

              

              

              

              
              

              

              

              

              

              

              

              

              

              

              

              

              
                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Logo</p>
                    {restaurants?.logo?.length
                      ? (
                        <ImageField
                          name={'logo'}
                          image={restaurants?.logo}
                          className='w-20 h-20'
                        />
                      ) : <p>No Logo</p>
                    }
                </div>
              

              
              

              

              

              

              

              

              

              

              

              

              

              

              
                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Coverphotos</p>
                    {restaurants?.cover_photos?.length
                      ? (
                        <ImageField
                          name={'cover_photos'}
                          image={restaurants?.cover_photos}
                          className='w-20 h-20'
                        />
                      ) : <p>No Coverphotos</p>
                    }
                </div>
              

              
              

              
                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Phone</p>
                    <p>{restaurants?.phone}</p>
                </div>
              

              

              

              

              

              

              

              

              

              

              

              

              
              

              

              
                <FormField label='Multi Text' hasTextareaHeight>
                  <textarea className={'w-full'} disabled value={restaurants?.address_text} />
                </FormField>
              

              

              

              

              

              

              

              

              

              

              

              
              

              

              

              

              
                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>Latitude</p>
                  <p>{restaurants?.latitude || 'No data'}</p>
                </div>
              

              

              

              

              

              

              

              

              

              
              

              

              

              

              
                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>Longitude</p>
                  <p>{restaurants?.longitude || 'No data'}</p>
                </div>
              

              

              

              

              

              

              

              

              

              
              

              

              

              

              

              

              

              

              
                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Status</p>
                    <p>{restaurants?.status ?? 'No data'}</p>
                </div>
              

              

              

              

              

              
              

              

              

              

              

              

              

              

              

              
                <FormField label='Isopennow'>
                    <SwitchField
                      field={{name: 'is_open_now', value: restaurants?.is_open_now}}
                      form={{setFieldValue: () => null}}
                      disabled
                    />
                </FormField>
              

              

              

              

              
              

              

              

              

              
                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>Averagepreptime(min)</p>
                  <p>{restaurants?.avg_prep_time_min || 'No data'}</p>
                </div>
              

              

              

              

              

              

              

              

              

              
              

              

              

              

              
                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>Minimumorderamount</p>
                  <p>{restaurants?.min_order_amount || 'No data'}</p>
                </div>
              

              

              

              

              

              

              

              

              

              
              

              

              

              

              
                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>Basedeliveryfee</p>
                  <p>{restaurants?.delivery_fee_base || 'No data'}</p>
                </div>
              

              

              

              

              

              

              

              

              

              
              

              

              

              

              
                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>Commissionrate</p>
                  <p>{restaurants?.commission_rate || 'No data'}</p>
                </div>
              

              

              

              

              

              

              

              

              

              
              

              

              

              

              
                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>Ratingaverage</p>
                  <p>{restaurants?.rating_avg || 'No data'}</p>
                </div>
              

              

              

              

              

              

              

              

              

              
              

              

              

              

              
                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>Ratingcount</p>
                  <p>{restaurants?.rating_count || 'No data'}</p>
                </div>
              

              

              

              

              

              

              

              

              

              
              

              

              

              

              

              

              

              

              

              

              
              
                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Owner</p>
                    
                    
                        <p>{restaurants?.owner?.firstName ?? 'No data'}</p>
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
                </div>
                 
              

              

              

              
              

                
                
                
                
                
                
                <>
                    <p className={'block font-bold mb-2'}>Restaurant_opening_hours Restaurant</p>
                    <CardBox
                      className='mb-6 border border-gray-300 rounded overflow-hidden'
                      hasTable
                    >
                        <div className='overflow-x-auto'>
                            <table>
                            <thead>
                            <tr>
                                
                                
                                
                                
                                <th>Dayofweek</th>
                                
                                
                                
                                <th>Opensat</th>
                                
                                
                                
                                <th>Closesat</th>
                                
                                
                                
                                <th>Isclosed</th>
                                
                                
                            </tr>
                            </thead>
                            <tbody>
                            {restaurants.restaurant_opening_hours_restaurant && Array.isArray(restaurants.restaurant_opening_hours_restaurant) &&
                              restaurants.restaurant_opening_hours_restaurant.map((item: any) => (
                                <tr key={item.id} onClick={() => router.push(`/restaurant_opening_hours/restaurant_opening_hours-view/?id=${item.id}`)}>
                                    
                                    
                                    
                                    
                                    <td data-label="day_of_week">
                                        { item.day_of_week }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="opens_at">
                                        { item.opens_at }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="closes_at">
                                        { item.closes_at }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="is_closed">
                                        { dataFormatter.booleanFormatter(item.is_closed) }
                                    </td>
                                    
                                    
                                </tr>
                              ))}
                            </tbody>
                        </table>
                        </div>
                        {!restaurants?.restaurant_opening_hours_restaurant?.length && <div className={'text-center py-4'}>No data</div>}
                    </CardBox>
                </>
                
                
                
                <>
                    <p className={'block font-bold mb-2'}>Menu_items Restaurant</p>
                    <CardBox
                      className='mb-6 border border-gray-300 rounded overflow-hidden'
                      hasTable
                    >
                        <div className='overflow-x-auto'>
                            <table>
                            <thead>
                            <tr>
                                
                                
                                
                                
                                
                                
                                <th>Name(FR)</th>
                                
                                
                                
                                <th>Name(AR)</th>
                                
                                
                                
                                <th>Description(FR)</th>
                                
                                
                                
                                <th>Description(AR)</th>
                                
                                
                                
                                
                                
                                <th>Price(DZD)</th>
                                
                                
                                
                                <th>Isavailable</th>
                                
                                
                                
                                <th>Preptime(min)</th>
                                
                                
                                
                                <th>Sortorder</th>
                                
                                
                            </tr>
                            </thead>
                            <tbody>
                            {restaurants.menu_items_restaurant && Array.isArray(restaurants.menu_items_restaurant) &&
                              restaurants.menu_items_restaurant.map((item: any) => (
                                <tr key={item.id} onClick={() => router.push(`/menu_items/menu_items-view/?id=${item.id}`)}>
                                    
                                    
                                    
                                    
                                    
                                    
                                    <td data-label="name">
                                        { item.name }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="name_ar">
                                        { item.name_ar }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="description">
                                        { item.description }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="description_ar">
                                        { item.description_ar }
                                    </td>
                                    
                                    
                                    
                                    
                                    
                                    <td data-label="price">
                                        { item.price }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="is_available">
                                        { dataFormatter.booleanFormatter(item.is_available) }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="prep_time_min">
                                        { item.prep_time_min }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="sort_order">
                                        { item.sort_order }
                                    </td>
                                    
                                    
                                </tr>
                              ))}
                            </tbody>
                        </table>
                        </div>
                        {!restaurants?.menu_items_restaurant?.length && <div className={'text-center py-4'}>No data</div>}
                    </CardBox>
                </>
                
                
                <>
                    <p className={'block font-bold mb-2'}>Carts Restaurant</p>
                    <CardBox
                      className='mb-6 border border-gray-300 rounded overflow-hidden'
                      hasTable
                    >
                        <div className='overflow-x-auto'>
                            <table>
                            <thead>
                            <tr>
                                
                                
                                
                                
                                
                                
                                <th>Status</th>
                                
                                
                                
                                <th>Subtotalamount</th>
                                
                                
                                
                                <th>Deliveryfee</th>
                                
                                
                                
                                <th>Totalamount</th>
                                
                                
                            </tr>
                            </thead>
                            <tbody>
                            {restaurants.carts_restaurant && Array.isArray(restaurants.carts_restaurant) &&
                              restaurants.carts_restaurant.map((item: any) => (
                                <tr key={item.id} onClick={() => router.push(`/carts/carts-view/?id=${item.id}`)}>
                                    
                                    
                                    
                                    
                                    
                                    
                                    <td data-label="status">
                                        { item.status }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="subtotal_amount">
                                        { item.subtotal_amount }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="delivery_fee">
                                        { item.delivery_fee }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="total_amount">
                                        { item.total_amount }
                                    </td>
                                    
                                    
                                </tr>
                              ))}
                            </tbody>
                        </table>
                        </div>
                        {!restaurants?.carts_restaurant?.length && <div className={'text-center py-4'}>No data</div>}
                    </CardBox>
                </>
                
                
                
                
                <>
                    <p className={'block font-bold mb-2'}>Orders Restaurant</p>
                    <CardBox
                      className='mb-6 border border-gray-300 rounded overflow-hidden'
                      hasTable
                    >
                        <div className='overflow-x-auto'>
                            <table>
                            <thead>
                            <tr>
                                
                                
                                <th>Ordernumber</th>
                                
                                
                                
                                
                                
                                
                                
                                
                                
                                
                                
                                <th>Orderstatus</th>
                                
                                
                                
                                <th>Paymentmethod</th>
                                
                                
                                
                                <th>Paymentstatus</th>
                                
                                
                                
                                <th>Subtotalamount</th>
                                
                                
                                
                                <th>Deliveryfee</th>
                                
                                
                                
                                <th>Commissionamount</th>
                                
                                
                                
                                <th>Totalamount</th>
                                
                                
                                
                                <th>Customernote</th>
                                
                                
                                
                                <th>Estimatedpreptime(min)</th>
                                
                                
                                
                                <th>Placedat</th>
                                
                                
                                
                                <th>Acceptedat</th>
                                
                                
                                
                                <th>Pickedupat</th>
                                
                                
                                
                                <th>Deliveredat</th>
                                
                                
                            </tr>
                            </thead>
                            <tbody>
                            {restaurants.orders_restaurant && Array.isArray(restaurants.orders_restaurant) &&
                              restaurants.orders_restaurant.map((item: any) => (
                                <tr key={item.id} onClick={() => router.push(`/orders/orders-view/?id=${item.id}`)}>
                                    
                                    
                                    <td data-label="order_number">
                                        { item.order_number }
                                    </td>
                                    
                                    
                                    
                                    
                                    
                                    
                                    
                                    
                                    
                                    
                                    
                                    <td data-label="order_status">
                                        { item.order_status }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="payment_method">
                                        { item.payment_method }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="payment_status">
                                        { item.payment_status }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="subtotal_amount">
                                        { item.subtotal_amount }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="delivery_fee">
                                        { item.delivery_fee }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="commission_amount">
                                        { item.commission_amount }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="total_amount">
                                        { item.total_amount }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="customer_note">
                                        { item.customer_note }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="estimated_prep_time_min">
                                        { item.estimated_prep_time_min }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="placed_at">
                                        { dataFormatter.dateTimeFormatter(item.placed_at) }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="accepted_at">
                                        { dataFormatter.dateTimeFormatter(item.accepted_at) }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="picked_up_at">
                                        { dataFormatter.dateTimeFormatter(item.picked_up_at) }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="delivered_at">
                                        { dataFormatter.dateTimeFormatter(item.delivered_at) }
                                    </td>
                                    
                                    
                                </tr>
                              ))}
                            </tbody>
                        </table>
                        </div>
                        {!restaurants?.orders_restaurant?.length && <div className={'text-center py-4'}>No data</div>}
                    </CardBox>
                </>
                
                
                
                
                <>
                    <p className={'block font-bold mb-2'}>Reviews Restaurant</p>
                    <CardBox
                      className='mb-6 border border-gray-300 rounded overflow-hidden'
                      hasTable
                    >
                        <div className='overflow-x-auto'>
                            <table>
                            <thead>
                            <tr>
                                
                                
                                
                                
                                
                                
                                
                                
                                <th>Rating</th>
                                
                                
                                
                                <th>Comment</th>
                                
                                
                                
                                
                                
                                <th>Ispublished</th>
                                
                                
                            </tr>
                            </thead>
                            <tbody>
                            {restaurants.reviews_restaurant && Array.isArray(restaurants.reviews_restaurant) &&
                              restaurants.reviews_restaurant.map((item: any) => (
                                <tr key={item.id} onClick={() => router.push(`/reviews/reviews-view/?id=${item.id}`)}>
                                    
                                    
                                    
                                    
                                    
                                    
                                    
                                    
                                    <td data-label="rating">
                                        { item.rating }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="comment">
                                        { item.comment }
                                    </td>
                                    
                                    
                                    
                                    
                                    
                                    <td data-label="is_published">
                                        { dataFormatter.booleanFormatter(item.is_published) }
                                    </td>
                                    
                                    
                                </tr>
                              ))}
                            </tbody>
                        </table>
                        </div>
                        {!restaurants?.reviews_restaurant?.length && <div className={'text-center py-4'}>No data</div>}
                    </CardBox>
                </>
                
                
                <>
                    <p className={'block font-bold mb-2'}>Restaurant_payouts Restaurant</p>
                    <CardBox
                      className='mb-6 border border-gray-300 rounded overflow-hidden'
                      hasTable
                    >
                        <div className='overflow-x-auto'>
                            <table>
                            <thead>
                            <tr>
                                
                                
                                
                                
                                <th>Grosssalesamount</th>
                                
                                
                                
                                <th>Commissionamount</th>
                                
                                
                                
                                <th>Netpayoutamount</th>
                                
                                
                                
                                <th>Status</th>
                                
                                
                                
                                <th>Periodstart</th>
                                
                                
                                
                                <th>Periodend</th>
                                
                                
                                
                                <th>Paidat</th>
                                
                                
                            </tr>
                            </thead>
                            <tbody>
                            {restaurants.restaurant_payouts_restaurant && Array.isArray(restaurants.restaurant_payouts_restaurant) &&
                              restaurants.restaurant_payouts_restaurant.map((item: any) => (
                                <tr key={item.id} onClick={() => router.push(`/restaurant_payouts/restaurant_payouts-view/?id=${item.id}`)}>
                                    
                                    
                                    
                                    
                                    <td data-label="gross_sales_amount">
                                        { item.gross_sales_amount }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="commission_amount">
                                        { item.commission_amount }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="net_payout_amount">
                                        { item.net_payout_amount }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="status">
                                        { item.status }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="period_start">
                                        { dataFormatter.dateTimeFormatter(item.period_start) }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="period_end">
                                        { dataFormatter.dateTimeFormatter(item.period_end) }
                                    </td>
                                    
                                    
                                    
                                    <td data-label="paid_at">
                                        { dataFormatter.dateTimeFormatter(item.paid_at) }
                                    </td>
                                    
                                    
                                </tr>
                              ))}
                            </tbody>
                        </table>
                        </div>
                        {!restaurants?.restaurant_payouts_restaurant?.length && <div className={'text-center py-4'}>No data</div>}
                    </CardBox>
                </>
                
                
                
                

                <BaseDivider />

                <BaseButton
                    color='info'
                    label='Back'
                    onClick={() => router.push('/restaurants/restaurants-list')}
                />
              </CardBox>
          </SectionMain>
      </>
    );
};

RestaurantsView.getLayout = function getLayout(page: ReactElement) {
    return (
      <LayoutAuthenticated
        
        permission={'READ_RESTAURANTS'}
        
      >
          {page}
      </LayoutAuthenticated>
    )
}

export default RestaurantsView;