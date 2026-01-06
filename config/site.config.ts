const siteConfig = {
    name: 'Kitchen Cabinet Guys',
    phone: {
        href: '8008097197',
        display: '(800) 809-7197'
    },
    address: '245 W. Roosevelt Rd 4 Unit 29, West Chicago, IL 60185',
    copyright: '© 2023 Kitchen Cabinet Guys',
    nav: [
        {
            type: 'dropdown',
            name: 'Services',
            routes: [
                {name: 'Cabinet Refacing', path: '#'},
                {name: 'Cabinet Doors Replacement', path: '#'},
                {name: 'Thermofoil Cabinet Door Repair', path: '#'},
                {name: 'Decorative Wall Panels', path: '#'}
            ]
        },
        {
            type: 'dropdown',
            name: 'Commercial',
            routes: []
        },
        {
            type: 'link',
            name: 'Gallery',
            route: '#gallery'
        },
        {
            type: 'dropdown',
            name: 'About Us',
            routes: []
        },
        {
            type: 'dropdown',
            name: 'Areas We Serve',
            routes: []
        },
        {
            type: 'link',
            name: 'Contact Us',
            route: '#form'
        }
    ],
    services: [
        'Cabinet Refacing', 'Cabinet Door Replacement', 'Thermofoil Cabinet Door Repair'
    ],
    heightHeaderWeb: 102,
    heightHeaderMobile: 57,
}

export default siteConfig;