import { useState, useEffect, useRef, useMemo } from "react";
import {
  getCustomers,
  paginateCustomers,
} from "../../utils/customerData";
import "./CustomersList.css";

import search from "../../assets/test_Search-3.svg";
import filter from "../../assets/test_Filter.svg";



const CustomersList = () => {
 
  const containerRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);

  const [allCustomers, setAllCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({
    field: "id",
    direction: "asc",
  });
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  
  useEffect(() => {
    setAllCustomers(getCustomers());
  }, []);

  
  


  const processedCustomers = useMemo(() => {
    let result = allCustomers;

    
  
     

    return result;
  }, [allCustomers, sortConfig]);

 
 
  const startIndex = Math.max(
    0,
    Math.floor(scrollTop / 60) - 5
  );
  const visibleCustomers = paginateCustomers(
    processedCustomers,
    startIndex,
    30
  );

  
  const handleSort = (field) => {
    setSortConfig((prev) => ({
      field,
      direction:
        prev.field === field && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  
  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop);
  };

  
  const formatDate = (date) => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    }).format(new Date(date));
  };

  

  return (
    <div className="customers-list">
      
      <div className="controls">
        <div className="search-container">
          
          <img src={search} className="search-icon" alt="DoubleTick" />
          <input
            type="text"
            className="search-input"
            placeholder="Search Customers"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filters">
          <button
            className="filters-button"
            onClick={() => setIsFiltersOpen(!isFiltersOpen)}
          >
            <span> Filters</span>
            <img src={filter} alt="DoubleTick" />
          </button>

          {isFiltersOpen && (
            <div className="filters-dropdown">
              <div className="filter-group">
                <h4>Filter 1</h4>
              </div>
              <div className="filter-group">
                <h4>Filter 2</h4>
              </div>
              <div className="filter-group">
                <h4>Filter 3</h4>
              </div>
              <div className="filter-group">
                <h4>Filter 4</h4>
              </div>
            </div>
          )}
        </div>
      </div>

      
      <div
        ref={containerRef}
        className="table-container"
        onScroll={handleScroll}
      >
        <table>
          <thead>
            <tr>
              <th>
                <input type="checkbox" />
              </th>
              <th onClick={() => handleSort("name")}>
               
              </th>
              <th onClick={() => handleSort("score")}>
                
              </th>
              <th onClick={() => handleSort("email")}>
               
              </th>
              <th onClick={() => handleSort("lastMessageAt")}>
               
              </th>
              <th onClick={() => handleSort("addedBy")}>
             
              </th>
            </tr>
          </thead>

          <tbody
            
          >
            {visibleCustomers.map((customer) => (
              <tr key={customer.id} style={{ height: 60, color:"black" }}>
                <td className="checkbox-cell">
                  <input type="checkbox" />
                </td>
                <td>
                  <div className="customer-cell">
                    <span className="customer-name">{customer.name}</span>
                    <span className="customer-phone">{customer.phone}</span>
                  </div>
                </td>
                <td>
                  <div
                    className="score"
                    
                  >
                    {customer.score}
                  </div>
                </td>
                <td>
                  <a href={`mailto:${customer.email}`} className="email">
                    {customer.email}
                  </a>
                </td>
                <td className="timestamp">
                  {formatDate(customer.lastMessageAt)}
                </td>
                <td>
                  <div className="user-cell">
                    <img
                      src={customer.avatar}
                      alt={customer.addedBy}
                      className="user-avatar"
                    />
                    {customer.addedBy}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Total count */}
        <div className="total-count">
          Showing {processedCustomers.length.toLocaleString()} customer
          {processedCustomers.length !== 1 ? "s" : ""}
        </div>
      </div>
    </div>
  );
};

export default CustomersList;
