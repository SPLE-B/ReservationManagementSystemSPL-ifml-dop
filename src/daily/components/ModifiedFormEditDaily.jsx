
import React from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Controller, useForm } from "react-hook-form";
import {
  Button,
  Form,
  InputField,
  SelectionField,
  MultiSelectionField,
  VisualizationAttr,
  Spinner,
  Modal,
} from "@/commons/components";
import {
  ALLOWED_PERMISSIONS,
  findAllowedPermission,
} from "@/commons/constants/allowedPermission";
import cleanFormData from "@/commons/utils/cleanFormData";
import updateDaily from '../services/updateDaily'
import { notifyError, notifySuccess} from "@/commons/utils/toaster";
import * as Layouts from "@/commons/layouts";

const ModifiedFormEditDaily = ({ 
	dailyData
 }) => {
  const { 
    control, 
    handleSubmit,
  } = useForm({defaultValues: dailyData})
  
  
  
  
  const navigate = useNavigate()
  
  const submit = (data) => {
    const cleanData = cleanFormData(data)
    updateDaily({
      ...cleanData,
    })
    .then(({ data: { data } }) => {
      navigate(`/booking`)
  	notifySuccess(`Update Daily berhasil!`);
    })
    .catch((error) => {
      console.error(error);
          notifyError(error);
    });
  }
  
  
  return (
	<div>
	  <Layouts.FormComponentLayout
		  title="Edit Daily" 
		  onSubmit={handleSubmit(submit)}
	
	    vas={[
		  ]}
	
		  formFields={[
	
	      <Controller
	        key="bookingDate"
	        name="bookingDate"
	        control={control}
	        render={({ field, fieldState }) => (
	        <InputField
	          label="Booking Date"
	          placeholder="Masukkan booking date"
	          fieldState={fieldState}
	          {...field}
	          isRequired={false}
			  defaultValues={dailyData.bookingDate}
	        />
	        )}
	      />
	
	,
	      <Controller
	        key="statusBooking"
	        name="statusBooking"
	        control={control}
	        render={({ field, fieldState }) => (
	        <InputField
	          label="Status Booking"
	          placeholder="Masukkan status booking"
	          fieldState={fieldState}
	          {...field}
	          isRequired={false}
			  defaultValues={dailyData.statusBooking}
	        />
	        )}
	      />
	
	,
	      <Controller
	        key="totalPrice"
	        name="totalPrice"
	        control={control}
	        render={({ field, fieldState }) => (
	        <InputField
	          label="Total Price"
	          placeholder="Masukkan total price"
	          fieldState={fieldState}
	          {...field}
	          isRequired={false}
			  defaultValues={dailyData.totalPrice}
	        />
	        )}
	      />
	
	,
	      <Controller
	        key="jumlahHari"
	        name="jumlahHari"
	        control={control}
	        render={({ field, fieldState }) => (
	        <InputField
	          label="Jumlah Hari"
	          placeholder="Masukkan jumlah hari"
	          fieldState={fieldState}
	          {...field}
	          isRequired={false}
			  defaultValues={dailyData.jumlahHari}
	        />
	        )}
	      />
	
		  ,
	
		  ]}
	
		  itemsEvents={[
		    <Button id="_hu4XJF2FEfGjCoBCLIsS7g" key="Submit" type="submit" variant="primary">Submit</Button>
	    ]}
	  />
	    
	</div>
  )
}

export default ModifiedFormEditDaily
