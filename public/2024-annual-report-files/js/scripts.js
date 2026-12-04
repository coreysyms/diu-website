(($, root, undefined) => {
	$(() => {

		'use strict';	

		
		// ******* Menu

		var active = true;

		$('.toggleMenu').click(function(){
			if (active) {
				$('.headerMovil').animate({
					right: 0,
				}, "slow")
				$('.headerMovil .toggleMenu i').addClass('fa-times');
				$('.headerMovil .toggleMenu i').removeClass('fa-bars');
				active = false;
			}else{
				$('.headerMovil').animate({
					right: -270,
				}, "slow")
				$('.headerMovil .toggleMenu i').removeClass('fa-times');
				$('.headerMovil .toggleMenu i').addClass('fa-bars');
				active = true;
			}
		})

		$('.headerMovil ul a').click(function(){
			$('.toggleMenu').click()
		})

		// ******* Funcion Show Panel Columns

		const showPanelColumns = (items) => {

			console.log(items.info)

			let template = `
			<div class="col-md-4 text-start">
			<div class="item line">        
			<h2>36</h2>
			<p>average number of proposals received per solicitation</p>
			</div>
			</div>
			`;

			$('#panel_column .title').html(items.title_metrics)
			// $('#panel_column .contentInfo').append('<hr>')

			items.info.forEach((item, index) => {

				let template = `
				<div class="col-md-4 text-start">
				<div class="item ${ ((index+1)%3 != 0) ? "line" : ""}">        
				<h2>${item.number}</h2>
				<p>${item.description}</p>
				</div>
				</div>
				`;

				$('#panel_column .contentInfo').append(template)

				if ((index+1)%3 == 0) {
					$('#panel_column .contentInfo').append('<hr>')

				}	   

			})

			$('body').addClass('no-scroll')

			$('#panel_column').fadeIn(() => {
				$('#panel_column .wrapp').addClass('active')
			})


		}


		$('#panel_column .exit').click(() => {
			$('#panel_column .wrapp').removeClass('active')
			$('#panel_column').fadeOut()
			$('body').removeClass('no-scroll')
			$('#panel_column .titlePrimary').empty()
			$('#panel_column .contentInfo').empty()
		})

	// ******* End Funcion Show Panel Columns

	// ******* Section Intro

		$('#openIntro').click((()=>{
			$('.textIntro').slideToggle()
		}))

	// ******* End Section Inetro

	// ******* Section 1
		
		$('#sec_1').click(()=>{

			const infoSec_1 = {
				title_metrics : 'FY 2023 Snapshot', 
				info : [
					{
						'number': '33',
						'description': 'Solicitations for commercial solutions posted to diu.mil <p class="spanRed">-<span>8</span>%</p>'
					},
					{
						'number': '1,768',
						'description': 'Commercial proposals received <p class="spanGreen">+<span>8</span>%</p>'
					},
					// {
					// 	'number': '54',
					// 	'description': 'Commercial proposals received per solicitation, on average <p class="spanGreen">+<span>20</span>%</p>'
					// },
					{
						'number': '90',
						'description': 'Prototype OT contracts awarded to commercial companies <p class="spanGreen">+<span>11</span>%</p>'
					},
					{
						'number': '$502.2M',
						'description': 'Total value of prototype OT contracts awarded to commercial companies ($298M) plus modifications from prior contracts <p class="spanGreen">+<span>145</span>%</p>'
					},
					{
						'number': '10',
						'description': 'Commercial solutions transitioned to DoD users <p class="spanRed">-<span>41</span>%</p>'
					},
					// {
					// 	'number': '$61.7M',
					// 	'description': 'Production OT (or other) contracts awarded to commercial companies'
					// },
					{
						'number': '197',
						'description': 'Average business days to award prototype OT contracts <p class="spanGreen">+<span>39</span>%</p>'
					},
					
				],
			}

			showPanelColumns(infoSec_1)

		})

	// ******* End Section 1


	// ******* Section 2
		
		$('#sec_2').click( async ()=>{


			const infoSec_2 = {
				title_metrics : 'Cumulative Snapshot', 
				info : [
					{
						'number': '62',
						'description': 'Total number of commercial solutions transitioned to DoD users <p class="spanGreen">+<span>19</span>%</p>'
					},
					{
						'number': '$5.5B',
						'description': 'Total value of production OT (or other) contracts awarded to commercial companies <p class="spanGreen">+<span>12</span>%</p>'
					},
					{
						'number': '188',
						'description': 'Prototype projects initiated to solve DoD challenges <p class="spanGreen">+<span>20</span>%</p>'
					},
					{
						'number': '6,828',
						'description': 'Commercial proposals received <p class="spanGreen">+<span>35</span>%</p>'
					},
					{
						'number': '450',
						'description': 'Prototype OT contracts awarded to commercial companies <p class="spanGreen">+<span>26</span>%</p>'
					},
					{
						'number': '69',
						'description': 'Projects have been completed (all prototyping efforts concluded) <p class="spanGreen">+<span>21</span>%</p>'
					},
					{
						'number': '$68B+',
						'description': 'In private investment leveraged (as of today) <p class="spanGreen">+<span>127</span>%</p>'
					},
					
				]
			}

			showPanelColumns(infoSec_2)

		})

		// Charts

		const paint_charts_sec_2 = (element, labels, data) => {

			const chartSec2_1 = document.getElementById(element);

			const chartSec2_1_data = {
				labels: labels,
				datasets: [
				{
					label: '',
					data: data,
					borderColor: '#2584C6',
					backgroundColor: '#92d0fc',
					pointStyle: 'circle',
					pointRadius: 5,
					pointHoverRadius: 7,
					pointHoverBackgroundColor: '#1B3C72',
					pointBorderWidth: 3
				}]
			};

			const chartSec2_1_config = {
				type: 'line',
				data: chartSec2_1_data,
				options: {
					responsive: true,
					interaction: {
						intersect: false,
						mode: 'index',
					},
					plugins: {
						legend: {
							display: false
						},
						title: {
							display: false
						},
						tooltip: {
							titleAlign	: 'center',
							displayColors: false,
							bodyAlign: 'center',
							bodyColor: '#92d0fc',
							bodyFont:{
								size: 20,
								weight: 'bold'
							}
						}
					}
				}
			};

			new Chart(chartSec2_1, { ...chartSec2_1_config });
		}

		const get_dataCharts_sec_2 = () => {

			const labels_1 = ['FY 2016','FY 2017','FY 2018','FY 2019','FY 2020','FY 2021','FY 2022', 'FY 2023']
			const data_1 = ['275','282','310','425','1016','1116','1636', '1768']
			paint_charts_sec_2('chartSec2_1', labels_1, data_1)

			const labels_2 = ['FY 2016','FY 2017','FY 2018','FY 2019','FY 2020','FY 2021','FY 2022', 'FY 2023']
			const data_2 = ['0','3','3','8','13','8','17','10']
			paint_charts_sec_2('chartSec2_2', labels_2, data_2)

			const labels_3 = ['FY 2016','FY 2017','FY 2018','FY 2019','FY 2020','FY 2021','FY 2022', 'FY 2023']
			const data_3 = ['12','47','35','57','56','72','81','90']
			paint_charts_sec_2('chartSec2_3', labels_3, data_3)

		}

	// ******* End Section 2

	// ******* End Section 3
	
		let init_chartSec3 = false
		const chart_3_labels = []
		const chart_3_data = []
		const chart_3_backgroundColor = []

		const paint_charts_sec_3 = (chart_3_labels, chart_3_data, chart_3_backgroundColor) => {

			const chartSec3 = document.getElementById('chartSec_3');

			let formatLabel = chart_3_labels.map((x) => x.title);
			let formatFooter = chart_3_labels.map((x) => x.body);

			const chartSec3_data = {
				labels: formatLabel,
				datasets: [
				{
					label: 'formatLabel',
					data: chart_3_data,
					backgroundColor: chart_3_backgroundColor,
					
				}]
			};

			const chartSec3_config = {
				type: 'doughnut',
				data: chartSec3_data,
				options: {
					responsive: true,
					cutout: '60%',
					interaction: {
						// mode: 'y',
						// intersect: false,
						// mode: 'index',
					},
					plugins: {
						legend: {
							display: true,

						},
						title: {
							display: false
						},
						tooltip: {
							callbacks: {
								title: function(tooltipItem) {
									return tooltipItem[0]['label'];
								},
								footer: function(tooltipItem) {
									console.log(tooltipItem)
									return formatFooter[tooltipItem[0].dataIndex];
								},
							},
							enabled: true,
							titleAlign	: 'center',
							displayColors: false,
							bodyAlign: 'center',
							bodyColor: '#92d0fc',
							footerColor: '#92d0fc',
							bodyFont: {
								size: 1,
							},
							footerFont:{
								size: 20,
								weight: 'bold',
							}
						}
					}
				}
			};



			init_chartSec3 = new Chart(chartSec3, { ...chartSec3_config });

		}

		$('#sec_3').click(() => {
						
			
			const chart_3_labels = [
				{
					title: 'DIU',
					body: '$29,5M'
				},
				{
					title: 'USAF',
					body: '$126,5M'
				},
				{
					title: 'CCMDs',
					body: '$37,1M'
				},
				{
					title: 'USSF',
					body: '$11,5M'
				},
				{
					title: 'USA',
					body: '$99,8M'
				},
				{
					title: 'USCG',
					body: '$831,4K'
				},
				{
					title: 'USMC',
					body: '$36,6M'
				},
				{
					title: 'OSD/Other',
					body: '$127,3M'
				},
				{
					title: 'USN',
					body: '$32,7M'
				}
			]
			const chart_3_data = ['5.89', '25.20', '7.39', '2.29', '19.89', '0.17', '7.29', '25.36', '6.51']
			const chart_3_backgroundColor = ['#255e91','#54b4fc','#d4e4bc','#ffcb77','#3587a4','#ef6f6c','#8da9c4','#8dd2c6','#e0e0e0',]
			

			$('#section3 .number').fadeOut()
			$('#section3 .wrappChartDoughnut').fadeIn(() => {
				paint_charts_sec_3(chart_3_labels, chart_3_data, chart_3_backgroundColor)
			})

		})

		$('#section3 .wrappChartDoughnut .exit').click(() => {
			$('#section3 .number').fadeIn()
			$('#section3 .wrappChartDoughnut').fadeOut(() => {
				init_chartSec3.destroy()
			})
		})
	// ******* End Section 3

	// ******* Section 4

	const setMap_4 = (states, statesHover, statesFunctions) => {
		$('#map').usmap({
			showLabels: false,
			'stateStyles': {
				fill: '#D4E9FA', 
				"stroke-width": 1,
				'stroke' : '#fff'
			},
			'stateHoverStyles': {
				fill: '#D4E9FA'
			},
			'stateSpecificStyles': {
				...states
			},
			
			stateSpecificHoverStyles: {
				...statesHover
			}, 


			'mouseoverState': {
				...statesFunctions
			},

			'mouseout' : function(event, data) {
				$('.infoTableMap').stop().slideUp()
			}
			
		});
		return
	}

	let dataMap = false

	const get_dataMap = () => {

		
		const res = [
			{
				"state": {
					"value": "AK",
					"label": "Alaska"
				},
				"number_of_contracts": 1,
				"amount_obligated": "$5.5M",
				"top_10": 0
			},
			{
				"state": {
					"value": "AL",
					"label": "Alabama"
				},
				"number_of_contracts": 5,
				"amount_obligated": "$16.3M",
				"top_10": 0
			},
			{
				"state": {
					"value": "AZ",
					"label": "Arizona"
				},
				"number_of_contracts": 7,
				"amount_obligated": "$59.4M",
				"top_10": 0
			},
			{
				"state": {
					"value": "CA",
					"label": "California"
				},
				"number_of_contracts": 159,
				"amount_obligated": "$635.1M",
				"top_10": 1
			},
			{
				"state": {
					"value": "CO",
					"label": "Colorado"
				},
				"number_of_contracts": 11,
				"amount_obligated": "$109.6M",
				"top_10": 1
			},
			{
				"state": {
					"value": "CT",
					"label": "Connecticut"
				},
				"number_of_contracts": 2,
				"amount_obligated": "$1.3M",
				"top_10": 0
			},
			{
				"state": {
					"value": "DC",
					"label": "District of Columbia"
				},
				"number_of_contracts": 4,
				"amount_obligated": "$2.1M",
				"top_10": 0
			},
			{
				"state": {
					"value": "DE",
					"label": "Delaware"
				},
				"number_of_contracts": 3,
				"amount_obligated": "$4.5M",
				"top_10": 0
			},
			{
				"state": {
					"value": "FL",
					"label": "Florida"
				},
				"number_of_contracts": 20,
				"amount_obligated": "$55.9M",
				"top_10": 1
			},
			{
				"state": {
					"value": "GA",
					"label": "Georgia"
				},
				"number_of_contracts": 1,
				"amount_obligated": "87.5K",
				"top_10": 0
			},
			{
				"state": {
					"value": "IA",
					"label": "Iowa"
				},
				"number_of_contracts": 1,
				"amount_obligated": "973.3K",
				"top_10": 0
			},
			{
				"state": {
					"value": "IL",
					"label": "Illinois"
				},
				"number_of_contracts": 8,
				"amount_obligated": "$38.5M",
				"top_10": 0
			},
			{
				"state": {
					"value": "IN",
					"label": "Indiana"
				},
				"number_of_contracts": 3,
				"amount_obligated": "$9.4M",
				"top_10": 0
			},
			{
				"state": {
					"value": "LA",
					"label": "Louisiana"
				},
				"number_of_contracts": 1,
				"amount_obligated": "$7.5M",
				"top_10": 0
			},
			{
				"state": {
					"value": "MA",
					"label": "Massachusetts"
				},
				"number_of_contracts": 22,
				"amount_obligated": "$60.9M",
				"top_10": 1
			},
			{
				"state": {
					"value": "MD",
					"label": "Maryland"
				},
				"number_of_contracts": 11,
				"amount_obligated": "$10.7M",
				"top_10": 1
			},
			{
				"state": {
					"value": "ME",
					"label": "Maine"
				},
				"number_of_contracts": 1,
				"amount_obligated": "$1.9M",
				"top_10": 0
			},
			{
				"state": {
					"value": "MI",
					"label": "Michigan"
				},
				"number_of_contracts": 7,
				"amount_obligated": "$12.8M",
				"top_10": 1
			},
			{
				"state": {
					"value": "MN",
					"label": "Minnesota"
				},
				"number_of_contracts": 4,
				"amount_obligated": "$10.1M",
				"top_10": 0
			},
			{
				"state": {
					"value": "MO",
					"label": "Missouri"
				},
				"number_of_contracts": 2,
				"amount_obligated": "$16.7M",
				"top_10": 0
			},
			{
				"state": {
					"value": "MS",
					"label": "Mississippi"
				},
				"number_of_contracts": 2,
				"amount_obligated": "$2.1M",
				"top_10": 0
			},
			{
				"state": {
					"value": "MT",
					"label": "Montana"
				},
				"number_of_contracts": 1,
				"amount_obligated": "8.9K",
				"top_10": 0
			},
			{
				"state": {
					"value": "NC",
					"label": "North Carolina"
				},
				"number_of_contracts": 3,
				"amount_obligated": "$5.0M",
				"top_10": 0
			},
			{
				"state": {
					"value": "NH",
					"label": "New Hampshire"
				},
				"number_of_contracts": 1,
				"amount_obligated": "834.4K",
				"top_10": 0
			},
			{
				"state": {
					"value": "NJ",
					"label": "New Jersey"
				},
				"number_of_contracts": 6,
				"amount_obligated": "$4.9M",
				"top_10": 0
			},
			{
				"state": {
					"value": "NM",
					"label": "New Mexico"
				},
				"number_of_contracts": 1,
				"amount_obligated": "$10.0M",
				"top_10": 0
			},
			{
				"state": {
					"value": "NY",
					"label": "New York"
				},
				"number_of_contracts": 12,
				"amount_obligated": "$36.8M",
				"top_10": 0
			},
			{
				"state": {
					"value": "OH",
					"label": "Ohio"
				},
				"number_of_contracts": 6,
				"amount_obligated": "$20.1M",
				"top_10": 0
			},
			{
				"state": {
					"value": "PA",
					"label": "Pennsylvania"
				},
				"number_of_contracts": 11,
				"amount_obligated": "$41.9M",
				"top_10": 1
			},
			{
				"state": {
					"value": "RI",
					"label": "Rhode Island"
				},
				"number_of_contracts": 2,
				"amount_obligated": "$2.6M",
				"top_10": 0
			},
			{
				"state": {
					"value": "TX",
					"label": "Texas"
				},
				"number_of_contracts": 21,
				"amount_obligated": "$76.2M",
				"top_10": 1
			},
			{
				"state": {
					"value": "UT",
					"label": "Utah"
				},
				"number_of_contracts": 6,
				"amount_obligated": "$25.3M",
				"top_10": 0
			},
			{
				"state": {
					"value": "VA",
					"label": "Virginia"
				},
				"number_of_contracts": 54,
				"amount_obligated": "$237.8M",
				"top_10": 1
			},
			{
				"state": {
					"value": "VT",
					"label": "Vermont"
				},
				"number_of_contracts": 2,
				"amount_obligated": "$6.0M",
				"top_10": 0
			},
			{
				"state": {
					"value": "WA",
					"label": "Washington"
				},
				"number_of_contracts": 20,
				"amount_obligated": "$55.9M",
				"top_10": 1
			},
			{
				"state": {
					"value": "WI",
					"label": "Wisconsin"
				},
				"number_of_contracts": 1,
				"amount_obligated": "47.9K",
				"top_10": 0
			},
			{
				"state": {
					"value": "WV",
					"label": "West Virginia"
				},
				"number_of_contracts": 1,
				"amount_obligated": "$3.8M",
				"top_10": 0
			}
		]
			
		let states = {}
		let statesHover = {}
		let statesFunctions = {}
		dataMap = res

		res.forEach((item) => {

			if (item.top_10 === 1 ) {
				states[item.state.value] = {fill: '#27C4A8'}
				statesHover[item.state.value] = {fill: '#167d74'}
				statesFunctions[item.state.value] = (event, data) => {
					showInfoState(data)
				}
			}else{
				states[item.state.value] = {fill: '#2283C7'}
				statesHover[item.state.value] = {fill: '#2A3F6D'}
				statesFunctions[item.state.value] = (event, data) => {
					showInfoState(data)
				}
			}

		})

		setMap_4(states, statesHover, statesFunctions)

		return

	}

	get_dataMap()

	const showInfoState = (data) => {

		const statteL = ['AK', 'WY','MT','ID','WA','OR','NV','CA','AZ','UT','CO','NM','ND','SD','NE']
		
		const selectState = dataMap.find((item) => item.state.value == data.name)
		
		$('.infoTableMap').removeClass('aux-right')
		$('.infoTableMap').removeClass('aux-left')

		$('.infoTableMap h2').html(selectState.state.label)
		$('.infoTableMap .contracts span').html(selectState.number_of_contracts)
		$('.infoTableMap .obligated span').html(selectState.amount_obligated)

		if (statteL.includes(data.name)) {
			$('.infoTableMap').addClass('aux-right')			
		}else{
			$('.infoTableMap').addClass('aux-left')
		}


		$('.infoTableMap').stop().slideDown()

	}


	$('#sec_4').click(() => {
		$('#section4 .panelAnimate-l').addClass('active')
		$('#section4 .panelAnimate-r').addClass('active')
	})

	$('#exit_sec_4').click(() => {
		$('#section4 .panelAnimate-l').removeClass('active')
		$('#section4 .panelAnimate-r').removeClass('active')
	})

	// ******* End Section 4

	// ******* Section 5
		
	$('#sec_5').click(()=>{
		$('.panelIcons').slideToggle();
		$('.slideIcons').slick({
			slidesToShow: 6,
			dots: false,
			arrows: false,
			autoplay: true,
			responsive: [
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 2,
					arrows: true,
				}
			},
			{
				breakpoint: 768,
				settings: {
					slidesToShow: 1,
					arrows: true,
				}
			},
			]
		});
	})

	$('.panelIcons .exit').click(()=>{
		$('.panelIcons').slideToggle();
		$('.slideIcons').slick('unslick');
	})

	// ******* End Section 5

	// ******* Section 6

	$('#sec_6').click(() => {		
		$('.sectionMap .panelImg').toggleClass('active')
		$('.sectionMap .paneltable').toggleClass('active')
	})

	$('#exit_sec_map').click(() => {		
		$('.sectionMap .panelImg').toggleClass('active')
		$('.sectionMap .paneltable').toggleClass('active')
	})

	// ******* End Section 6

	// ******* Section 7

	const createChart_7 = (element, labels, data) => {

		const chartSec7 = document.getElementById(element);

			const chartSec7_data = {
				labels: labels,
				datasets: [
				{
					label: labels,
					data: data,
					backgroundColor: ['#2584C6', '#1B3C72'],
					
				}]
			};

			const chartSec7_config = {
				type: 'doughnut',
				data: chartSec7_data,
				options: {
					responsive: true,
					cutout: '70%',
					interaction: {
						// mode: 'y',
						// intersect: false,
						// mode: 'index',
					},
					plugins: {
						legend: {
							display: false
						},
						title: {
							display: false
						},
						tooltip: {
							enabled: false,
							titleAlign	: 'center',
							displayColors: false,
							bodyAlign: 'center',
							bodyColor: '#92d0fc',
							bodyFont:{
								size: 0,
								weight: 'bold'
							}
						}
					}
				}
			};

			new Chart(chartSec7, { ...chartSec7_config });
	}

	// createChart_7('chartSec7_1', ['Award Count 140 (+12%)',false], [31, (100-31)])
	// createChart_7('chartSec7_2', ['Award Count 321 (+22%)',false], [71, (100-71)])
	// createChart_7('chartSec7_3', ['Award Count 273 (+6%)',false], [61, (100-61)])

	const numberWithPoints = (x) => {
  	return x.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, '.');
	}

	function animateNumbers(){			
		$('.sectionPanels article h3 span').each(function (argument) {
			let ele = $(this)
			$({ Counter: 0 }).animate({
				Counter: ele.text()
			}, {
				duration: 3000,
				easing: 'swing',
				step: function() {
					ele.text(numberWithPoints(Math.ceil(this.Counter)));
				}
			});
		})
	}


	// ******* End Section 7

	// ******* Section 8

	$('.itemNumber .generalButton').each(function(){
		$(this).click(() => {
			// $('.itemNumber aside').each(function(){
			// 	$(this).slideUp()
			// })
			$(this).siblings('article').slideToggle()
		})
	})

	// ******* End Section 8

	// ******* Section 9

	$('.sectionProfiles .btnVideo').each(function(){
		$(this).click(() => {
			const dataVideo = $(this).data('videourl')
			const iframe = ` <iframe src="https://www.youtube.com/embed/${dataVideo}?si=pKM5Ll5sc_jiCix7" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`
			$('#pop_up_video .wrapp').html(iframe)
			$('body').addClass('no-scroll')
			$('#pop_up_video').fadeIn()
		})
	})
	
	$('#pop_up_video .exit').click(() => {
		$('#pop_up_video .wrapp').html('')
		$('#pop_up_video').fadeOut()
		$('body').removeClass('no-scroll')
	})


	// ******* End Section 9


	let call_data_sec_2 = true

	 $(document).on('scroll', function(e) { 
		
		const currnetScroll = $(document).scrollTop()

		if ((currnetScroll >= $('#section2').offset().top) && call_data_sec_2) {
			call_data_sec_2 = false
			get_dataCharts_sec_2()
		}

	})


	let shootAnimateNumbers = true

	$(document).on('scroll', function(e) { 
		const desplazamientoActual = $(document).scrollTop();
		if (((desplazamientoActual+200) >= $('.sectionPanels').offset().top) && shootAnimateNumbers) {
			animateNumbers()	
			shootAnimateNumbers = false
		}
		
	})
		

	});

})(jQuery, this);
