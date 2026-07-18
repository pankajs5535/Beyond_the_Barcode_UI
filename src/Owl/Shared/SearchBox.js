import { FaSearch } from "react-icons/fa";

import "./SearchBox.css";

const SearchBox = ({

    search,
    setSearch,

    showType = false,
    typeValue,
    setTypeValue,
    typeOptions = [],

    showStatus = false,
    statusValue,
    setStatusValue,
    statusOptions = [],

    showDateRange = false,
    fromDate,
    setFromDate,
    toDate,
    setToDate,

    onSearch,
    onClear,

    placeholder = "Search..."

}) => {

    return (



        <div className="search-card">




            <div className="search-card-header">

                <h5>

                    Filters & Search

                </h5>

            </div>

            <div className="search-card-body">

                {/* <div className="row g-3"> */}
                <div className="row g-3 align-items-end">

                    {/* <div className="col-lg-4"> */}
                    <div className="col-lg">

                        <label className="form-label">

                            Search

                        </label>

                        <div className="input-group">

                            <span className="input-group-text">

                                <FaSearch />

                            </span>

                            <input
                                type="text"
                                className="form-control"
                                placeholder={placeholder}
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                        </div>

                    </div>

                    {

                        showType && (

                            <div className="col-lg">


                                <label className="form-label">

                                    Supplier Type

                                </label>

                                <select
                                    className="form-select"
                                    value={typeValue}
                                    onChange={(e) => setTypeValue(e.target.value)}
                                >

                                    <option value="">
                                        All
                                    </option>

                                    {

                                        typeOptions.map((item, index) => (

                                            <option
                                                key={index}
                                                value={item.value}
                                            >

                                                {item.label}

                                            </option>

                                        ))

                                    }

                                </select>

                            </div>

                        )

                    }

                    {

                        showStatus && (


                            <div className="col-lg">

                                <label className="form-label">

                                    Status

                                </label>

                                <select
                                    className="form-select"
                                    value={statusValue}
                                    onChange={(e) => setStatusValue(e.target.value)}
                                >

                                    <option value="">
                                        All
                                    </option>

                                    {

                                        statusOptions.map((item, index) => (

                                            <option
                                                key={index}
                                                value={item.value}
                                            >

                                                {item.label}

                                            </option>

                                        ))

                                    }

                                </select>

                            </div>

                        )

                    }

                    {

                        showDateRange && (

                            <>

                                <div className="col-lg">

                                    <label className="form-label">

                                        From Date

                                    </label>

                                    <input
                                        type="date"
                                        className="form-control"
                                        value={fromDate}
                                        onChange={(e) => setFromDate(e.target.value)}
                                    />

                                </div>

                                <div className="col-lg">

                                    <label className="form-label">

                                        To Date

                                    </label>

                                    <input
                                        type="date"
                                        className="form-control"
                                        value={toDate}
                                        onChange={(e) => setToDate(e.target.value)}
                                    />

                                </div>

                            </>

                        )

                    }

                    {/* <div className="col-12">

                        <div className="d-flex justify-content-end gap-2 mt-2"> */}
                    <div className="col-auto d-flex align-items-end"> 

                        <div className="d-flex gap-2 w-100">

                            <button
                                type="button"
                                className="btn btn-primary flex-fill"
                                onClick={onSearch}
                            >

                                <FaSearch className="me-2" />

                                Search

                            </button>

                            <button
                                type="button"
                                className="btn btn-outline-secondary flex-fill"
                                onClick={onClear}
                            >

                                Clear

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div >
    );

};

export default SearchBox;