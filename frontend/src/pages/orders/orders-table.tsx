import { mdiChartTimelineVariant } from '@mdi/js'
import Head from 'next/head'
import { uniqueId } from 'lodash';
import React, { ReactElement, useState } from 'react'
import CardBox from '../../components/CardBox'
import LayoutAuthenticated from '../../layouts/Authenticated'
import SectionMain from '../../components/SectionMain'
import SectionTitleLineWithButton from '../../components/SectionTitleLineWithButton'
import { getPageTitle } from '../../config'
import TableOrders from '../../components/Orders/TableOrders'
import BaseButton from '../../components/BaseButton'
import axios from "axios";
import Link from "next/link";
import {useAppDispatch, useAppSelector} from "../../stores/hooks";
import CardBoxModal from "../../components/CardBoxModal";
import DragDropFilePicker from "../../components/DragDropFilePicker";
import {setRefetch, uploadCsv} from '../../stores/orders/ordersSlice';


import {hasPermission} from "../../helpers/userPermissions";



const OrdersTablesPage = () => {
  const [filterItems, setFilterItems] = useState([]);
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [isModalActive, setIsModalActive] = useState(false);
  const [showTableView, setShowTableView] = useState(false);

  
  const { currentUser } = useAppSelector((state) => state.auth);
  

  const dispatch = useAppDispatch();


  const [filters] = useState([{label: 'Ordernumber', title: 'order_number'},{label: 'Customernote', title: 'customer_note'},
          {label: 'Estimatedpreptime(min)', title: 'estimated_prep_time_min', number: 'true'},
          {label: 'Subtotalamount', title: 'subtotal_amount', number: 'true'},{label: 'Deliveryfee', title: 'delivery_fee', number: 'true'},{label: 'Commissionamount', title: 'commission_amount', number: 'true'},{label: 'Totalamount', title: 'total_amount', number: 'true'},
          {label: 'Placedat', title: 'placed_at', date: 'true'},{label: 'Acceptedat', title: 'accepted_at', date: 'true'},{label: 'Pickedupat', title: 'picked_up_at', date: 'true'},{label: 'Deliveredat', title: 'delivered_at', date: 'true'},
    
    
    {label: 'Customer', title: 'customer'},
    
    
    
    {label: 'Restaurant', title: 'restaurant'},
    
    
    
    {label: 'Driver', title: 'driver'},
    
    
    
    {label: 'Deliveryaddress', title: 'delivery_address'},
    
    
              
          {label: 'Orderstatus', title: 'order_status', type: 'enum', options: ['placed','restaurant_accepted','restaurant_rejected','preparing','ready_for_pickup','picked_up','on_the_way','delivered','canceled']},{label: 'Paymentmethod', title: 'payment_method', type: 'enum', options: ['cash_on_delivery']},{label: 'Paymentstatus', title: 'payment_status', type: 'enum', options: ['unpaid','paid']},
  ]);
    
    const hasCreatePermission = currentUser && hasPermission(currentUser, 'CREATE_ORDERS');
    

    const addFilter = () => {
        const newItem = {
            id: uniqueId(),
            fields: {
                filterValue: '',
                filterValueFrom: '',
                filterValueTo: '',
                selectedField: '',
            },
        };
        newItem.fields.selectedField = filters[0].title;
        setFilterItems([...filterItems, newItem]);
    };

    const getOrdersCSV = async () => {
        const response = await axios({url: '/orders?filetype=csv', method: 'GET',responseType: 'blob'});
        const type = response.headers['content-type']
        const blob = new Blob([response.data], { type: type })
        const link = document.createElement('a')
        link.href = window.URL.createObjectURL(blob)
        link.download = 'ordersCSV.csv'
        link.click()
    };

    const onModalConfirm = async () => {
        if (!csvFile) return;
        await dispatch(uploadCsv(csvFile));
        dispatch(setRefetch(true));
        setCsvFile(null);
        setIsModalActive(false);
    };

    const onModalCancel = () => {
        setCsvFile(null);
        setIsModalActive(false);
    };

  return (
    <>
      <Head>
        <title>{getPageTitle('Orders')}</title>
      </Head>
      <SectionMain>
        <SectionTitleLineWithButton icon={mdiChartTimelineVariant} title="Orders" main>
        {''}
        </SectionTitleLineWithButton>
        <CardBox className='mb-6' cardBoxClassName='flex flex-wrap'>
          
            {hasCreatePermission && <BaseButton className={'mr-3'} href={'/orders/orders-new'} color='info' label='New Item'/>}
          
          <BaseButton
              className={'mr-3'}
              color='info'
              label='Filter'
              onClick={addFilter}
          />
          <BaseButton className={'mr-3'} color='info' label='Download CSV' onClick={getOrdersCSV} />
          
            {hasCreatePermission && (
              <BaseButton
                color='info'
                label='Upload CSV'
                onClick={() => setIsModalActive(true)}
              />
            )}
          
          <div className='md:inline-flex items-center ms-auto'>
            <div id='delete-rows-button'></div>
            
              <Link href={'/orders/orders-list'}>
                Back to <span className='capitalize'>kanban</span>
              </Link>
            
          </div>
        </CardBox>
        <CardBox className="mb-6" hasTable>
          <TableOrders
            filterItems={filterItems}
            setFilterItems={setFilterItems}
            filters={filters}
            showGrid={true}
            />
        </CardBox>
      </SectionMain>
      <CardBoxModal
          title='Upload CSV'
          buttonColor='info'
          buttonLabel={'Confirm'}
        // buttonLabel={false ? 'Deleting...' : 'Confirm'}
          isActive={isModalActive}
          onConfirm={onModalConfirm}
          onCancel={onModalCancel}
      >
          <DragDropFilePicker
              file={csvFile}
              setFile={setCsvFile}
              formats={'.csv'}
          />
      </CardBoxModal>
    </>
  )
}

OrdersTablesPage.getLayout = function getLayout(page: ReactElement) {
  return (
      <LayoutAuthenticated
        
        permission={'READ_ORDERS'}
        
      >
          {page}
      </LayoutAuthenticated>
  )
}

export default OrdersTablesPage
