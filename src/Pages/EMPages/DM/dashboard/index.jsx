import React from 'react'
import { Col, Container, Row } from 'reactstrap'
//import money from '../../../../assets/images/money.svg';
//import file from '../../../../assets/images/file.svg';
//import totalUser from '../../../../assets/images/totalUsers.svg';
//import pending from '../../../../assets/images/pendingRequest.svg';
import DashboardCard from '../../../../components/elements/DashboardCard';
import PhysicalInspection from '../../../../components/modules/EngineeringModule/DM/PhysicalInspection/home';
import FinalApproval from '../../../../components/modules/EngineeringModule/DM/FinalApproval/home';
import PossessionOrder from '../../../../components/modules/EngineeringModule/DM/PossessionOrder/home';
import SiteConstructionPlan from '../../../../components/modules/EngineeringModule/DM/SiteConstructionPlan/home';
import DrawingApproval from '../../../../components/modules/EngineeringModule/DM/DrawingApproval/home';
import Recommendation from '../../../../components/modules/EngineeringModule/DM/Recommendation/home';
import Payment from '../../../../components/modules/EngineeringModule/DM/Payment/home';
import RequestForms from '../../../../components/modules/EngineeringModule/DM/RequestForms/home';
import Surveillance from '../../../../components/modules/EngineeringModule/DM/Surveillance/home';
import Electrical from '../../../../components/modules/EngineeringModule/DM/Electrical/home';
import Wastage from '../../../../components/modules/EngineeringModule/DM/Wastage/home';
import Auction from '../../../../components/modules/EngineeringModule/DM/Auction/home';
import Helpdesk from '../../../../components/modules/EngineeringModule/DM/Helpdesk/home';

function dashboard() {
  const cardData = [
    {
      title: "Total Exports",
      value: "$2.5M",
      desc: "+12% this month",
      icon: '',
      bgColor: "#AF52DE1A",
      valueColor: "#000",
      cardClass: "card-purple",
    },
    {
      title: "Active Proposals",
      value: "03",
      desc: "1 Under Review",
      icon: '',
      bgColor: "#32ADE61A",
      valueColor: "#239CB2",
      cardClass: "card-blue",
    },
    {
      title: "Pending Requests",
      value: "01",
      desc: "Total 3 Requests",
      icon: "pending",
      bgColor: "#FFCC001A",
      valueColor: "#8B8409",
      cardClass: "card-orange",
    },
    {
      title: "Users",
      value: "08",
      desc: "5 Users are active",
      icon: "totalUser",
      bgColor: "#34C7591A",
      valueColor: "#1A8B09",
      cardClass: "card-green",
    },
    {
      title: "Pending Requests",
      value: "01",
      desc: "Total 3 Requests",
      icon: pending,
      bgColor: "#FFCC001A",
      valueColor: "#8B8409",
      cardClass: "card-orange",
    },
  ];


  return (
    <Container className='py-3'>
      <Row>
        <Col lg={12}>
          <h4 className='dasboard-heading mb-4'>Dashboard</h4>
          <DashboardCard data={cardData} />
        </Col>
        <Col lg={12} className='mt-3'>
          <PhysicalInspection />
        </Col>
        <Col lg={12} className='mt-3'>
          <FinalApproval />
        </Col>

        <Col lg={12} className='mt-3'>
          <PossessionOrder />
        </Col>


        <Col lg={12} className='mt-3'>
          <SiteConstructionPlan />
        </Col>

        <Col lg={12} className='mt-3'>
          <DrawingApproval />
        </Col>


        <Col lg={12} className='mt-3'>
          <Recommendation />
        </Col>


        <Col lg={12} className='mt-3'>
          <Payment />
        </Col>


        <Col lg={12} className='mt-3'>
          <RequestForms />
        </Col>


        <Col lg={12} className='mt-3'>
          <Surveillance />
        </Col>

        <Col lg={12} className='mt-3' >
          <Electrical />
        </Col>

        <Col lg={12} className='mt-3'>
          <Wastage />
        </Col>

        <Col lg={12} className='mt-3'>
          <Auction />
        </Col>

        <Col lg={12} className='mt-3'>
          <Helpdesk />
        </Col>


      </Row>
    </Container>
  )
}

export default dashboard
