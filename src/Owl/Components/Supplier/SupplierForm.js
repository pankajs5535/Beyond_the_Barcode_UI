import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
import "./Supplier.css";
import SupplierService from "./SupplierService";
import { useNavigate, useParams } from "react-router-dom";


const SupplierForm = ({
    isEdit = false,
    supplier = null,
    onSave,
    onCancel
}) => {

    const navigate = useNavigate();
    const { id } = useParams();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        SupplierCode: "",
        SupplierName: "",
        SupplierType: "",
        ContactPersonName: "",
        Email: "",
        Phone: "",
        AlternatePhone: "",

        Address: "",
        City: "",
        State: "",
        Country: "",
        PostalCode: "",

        Gstnumber: "",
        Pannumber: "",
        LicenseNumber: "",
        LicenseType: "",
        LicenseExpiryDate: "",

        BankAccountNumber: "",
        BankIfsccode: "",
        BankName: "",

        LeadTimeDays: 0,
        CreditLimit: 0,
        CreditDays: 0,
        PaymentTerms: "",
        QualityRating: "",

        IsApproved: false,
        IsBlacklisted: false,
        BlacklistReason: "",
        IsActive: true,

        Remarks: ""
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (isEdit && supplier) {
            setFormData({
                ...formData,
                ...supplier,
                LicenseExpiryDate: supplier.LicenseExpiryDate || ""
            });
        }
    }, [supplier]);


    useEffect(() => {

        if (id) {

            loadSupplier();

        }

    }, [id]);

    const loadSupplier = async () => {

        try {

            setLoading(true);

            const response = await SupplierService.getById(id);

            // setFormData(response.data);
            const data = response.data;

            setFormData({
                SupplierId: data.supplierId,
                SupplierCode: data.supplierCode,
                SupplierName: data.supplierName,
                SupplierType: data.supplierType,
                ContactPersonName: data.contactPersonName,
                Email: data.email,
                Phone: data.phone,
                AlternatePhone: data.alternatePhone,
                Address: data.address,
                City: data.city,
                State: data.state,
                Country: data.country,
                PostalCode: data.postalCode,
                Gstnumber: data.gstnumber,
                Pannumber: data.pannumber,
                LicenseNumber: data.licenseNumber,
                LicenseType: data.licenseType,
                LicenseExpiryDate: data.licenseExpiryDate,
                BankAccountNumber: data.bankAccountNumber,
                BankIfsccode: data.bankIfsccode,
                BankName: data.bankName,
                LeadTimeDays: data.leadTimeDays,
                CreditLimit: data.creditLimit,
                CreditDays: data.creditDays,
                PaymentTerms: data.paymentTerms,
                QualityRating: data.qualityRating,
                IsApproved: data.isApproved,
                IsBlacklisted: data.isBlacklisted,
                BlacklistReason: data.blacklistReason,
                IsActive: data.isActive,
                Remarks: data.remarks
            });

        }
        catch (error) {

            console.error(error);

        }
        finally {

            setLoading(false);

        }

    };

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const validate = () => {

        const validationErrors = {};

        if (!formData.SupplierCode.trim())
            validationErrors.SupplierCode = "Supplier Code is required.";

        if (!formData.SupplierName.trim())
            validationErrors.SupplierName = "Supplier Name is required.";

        if (!formData.SupplierType.trim())
            validationErrors.SupplierType = "Supplier Type is required.";

        if (!formData.Country.trim())
            validationErrors.Country = "Country is required.";

        if (formData.Email) {
            const emailRegex =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(formData.Email))
                validationErrors.Email = "Invalid Email.";
        }

        setErrors(validationErrors);

        return Object.keys(validationErrors).length === 0;
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validate())
            return;

        setLoading(true);

        try {

            // if (isEdit) {
            //     await SupplierService.update(formData);
            // } else {
            //     await SupplierService.create(formData);
            // }

            // if (id) {

            //     await SupplierService.update(formData);

            // }
            // else {

            //     await SupplierService.create(formData);

            // }


            const payload = {
                ...formData,

                LicenseExpiryDate:
                    formData.LicenseExpiryDate === ""
                        ? null
                        : formData.LicenseExpiryDate,

                QualityRating:
                    formData.QualityRating === ""
                        ? null
                        : Number(formData.QualityRating)
            };

            if (id) {

                await SupplierService.update(payload);

            }
            else {
                console.log(JSON.stringify(payload, null, 2));
                await SupplierService.create(payload);

            }
            if (onSave)
                onSave();

            else
                navigate("/suppliers");

        } catch (error) {

            // console.error(error);
            // console.log(error.response.data);
            console.log(JSON.stringify(error.response.data, null, 2));

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="supplier-form">

            <form onSubmit={handleSubmit}>

                <div className="card shadow-sm mb-4">

                    <div className="card-header fw-bold">
                        Basic Information
                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Supplier Code
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="SupplierCode"
                                    value={formData.SupplierCode}
                                    onChange={handleChange}
                                />

                                {errors.SupplierCode &&
                                    <small className="text-danger">
                                        {errors.SupplierCode}
                                    </small>
                                }

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Supplier Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="SupplierName"
                                    value={formData.SupplierName}
                                    onChange={handleChange}
                                />

                                {errors.SupplierName &&
                                    <small className="text-danger">
                                        {errors.SupplierName}
                                    </small>
                                }

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Supplier Type
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="SupplierType"
                                    value={formData.SupplierType}
                                    onChange={handleChange}
                                />

                                {errors.SupplierType &&
                                    <small className="text-danger">
                                        {errors.SupplierType}
                                    </small>
                                }

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Contact Person
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="ContactPersonName"
                                    value={formData.ContactPersonName}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    name="Email"
                                    value={formData.Email}
                                    onChange={handleChange}
                                />

                                {errors.Email &&
                                    <small className="text-danger">
                                        {errors.Email}
                                    </small>
                                }

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Phone
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="Phone"
                                    value={formData.Phone}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Alternate Phone
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="AlternatePhone"
                                    value={formData.AlternatePhone}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>

                </div>

                <div className="card shadow-sm mb-4">

                    <div className="card-header fw-bold">
                        Address Information
                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-12 mb-3">

                                <label className="form-label">
                                    Address
                                </label>

                                <textarea
                                    className="form-control"
                                    rows="3"
                                    name="Address"
                                    value={formData.Address}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label className="form-label">
                                    City
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="City"
                                    value={formData.City}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label className="form-label">
                                    State
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="State"
                                    value={formData.State}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label className="form-label">
                                    Country
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="Country"
                                    value={formData.Country}
                                    onChange={handleChange}
                                />

                                {errors.Country &&
                                    <small className="text-danger">
                                        {errors.Country}
                                    </small>
                                }

                            </div>

                            <div className="col-md-3 mb-3">

                                <label className="form-label">
                                    Postal Code
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="PostalCode"
                                    value={formData.PostalCode}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>

                </div>

                <div className="card shadow-sm mb-4">

                    <div className="card-header fw-bold">
                        Tax & License Information
                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    GST Number
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="Gstnumber"
                                    value={formData.Gstnumber}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    PAN Number
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="Pannumber"
                                    value={formData.Pannumber}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    License Number
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="LicenseNumber"
                                    value={formData.LicenseNumber}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    License Type
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="LicenseType"
                                    value={formData.LicenseType}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    License Expiry Date
                                </label>

                                <input
                                    type="date"
                                    className="form-control"
                                    name="LicenseExpiryDate"
                                    value={formData.LicenseExpiryDate}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>

                </div>

                <div className="card shadow-sm mb-4">

                    <div className="card-header fw-bold">
                        Bank Information
                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Bank Account Number
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="BankAccountNumber"
                                    value={formData.BankAccountNumber}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    IFSC Code
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="BankIfsccode"
                                    value={formData.BankIfsccode}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">
                                    Bank Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="BankName"
                                    value={formData.BankName}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>

                </div>

                <div className="card shadow-sm mb-4">

                    <div className="card-header fw-bold">
                        Business Information
                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-3 mb-3">

                                <label className="form-label">
                                    Lead Time (Days)
                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="LeadTimeDays"
                                    value={formData.LeadTimeDays}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label className="form-label">
                                    Credit Limit
                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="CreditLimit"
                                    value={formData.CreditLimit}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label className="form-label">
                                    Credit Days
                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="CreditDays"
                                    value={formData.CreditDays}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label className="form-label">
                                    Quality Rating
                                </label>

                                <select
                                    className="form-select"
                                    name="QualityRating"
                                    value={formData.QualityRating}
                                    onChange={handleChange}
                                >
                                    <option value={0}>Select</option>
                                    <option value="1">1</option>
                                    <option value="2">2</option>
                                    <option value="3">3</option>
                                    <option value="4">4</option>
                                    <option value="5">5</option>
                                </select>

                            </div>

                            <div className="col-md-12 mb-3">

                                <label className="form-label">
                                    Payment Terms
                                </label>

                                <textarea
                                    rows="3"
                                    className="form-control"
                                    name="PaymentTerms"
                                    value={formData.PaymentTerms}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>

                </div>

                <div className="card shadow-sm mb-4">

                    <div className="card-header fw-bold">
                        Status Information
                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-3 mb-3">

                                <div className="form-check mt-4">

                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        name="IsApproved"
                                        checked={formData.IsApproved}
                                        onChange={handleChange}
                                    />

                                    <label className="form-check-label">
                                        Approved
                                    </label>

                                </div>

                            </div>

                            <div className="col-md-3 mb-3">

                                <div className="form-check mt-4">

                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        name="IsBlacklisted"
                                        checked={formData.IsBlacklisted}
                                        onChange={handleChange}
                                    />

                                    <label className="form-check-label">
                                        Blacklisted
                                    </label>

                                </div>

                            </div>

                            <div className="col-md-3 mb-3">

                                <div className="form-check mt-4">

                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        name="IsActive"
                                        checked={formData.IsActive}
                                        onChange={handleChange}
                                    />

                                    <label className="form-check-label">
                                        Active
                                    </label>

                                </div>

                            </div>

                            <div className="col-md-12 mb-3">

                                <label className="form-label">
                                    Blacklist Reason
                                </label>

                                <textarea
                                    rows="2"
                                    className="form-control"
                                    name="BlacklistReason"
                                    value={formData.BlacklistReason}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-12 mb-3">

                                <label className="form-label">
                                    Remarks
                                </label>

                                <textarea
                                    rows="3"
                                    className="form-control"
                                    name="Remarks"
                                    value={formData.Remarks}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>

                </div>

                <div className="card shadow-sm">

                    <div className="card-body">

                        <div className="d-flex justify-content-end gap-2">

                            <button
                                type="submit"
                                className="btn btn-success"
                                disabled={loading}
                            >
                                {loading
                                    ? "Saving..."
                                    : isEdit
                                        ? "Update"
                                        : "Save"}
                            </button>

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => {

                                    if (onCancel)
                                        onCancel();
                                    else
                                        navigate("/suppliers");

                                }}
                            >
                                Cancel
                            </button>

                        </div>

                    </div>

                </div>

            </form>

        </div>

    );

};

export default SupplierForm;