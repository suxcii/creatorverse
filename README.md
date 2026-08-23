# WEB103 Prework - Creatorverse

Submitted by: **Success Idemudia**

About this web app: **Creatorverse is a React and Supabase app that allows users to discover and manage content creators they enjoy. Users can view creators, visit their social media pages, view individual creator details, add new creators, edit creator information, and delete creators.**

Time spent: **10 hours**

## Creatorverse User Flow

```text
                                       /
                                       ↓
                              ┌─────────────────┐
                              │   CREATORVERSE  │
                              │                 │
                              │    View All     │
                              │    Creators     │
                              │                 │
                              │   Add Creator   │
                              └────────┬────────┘
                                       │
                         ┌─────────────┴─────────────┐
                         ↓                           ↓
                    /creators                     /add
                         ↓                           ↓
                   Creator Card                  Add Form
                      │      │                       │
                      │      └── Visit Creator       ↓
                      ↓                           Supabase
                 View Details
                      ↓
                 Edit Creator
                   │       │
                   ↓       ↓
                 Save    Delete
                   │       │
                   └───┬───┘
                       ↓
                    Supabase
```

## Required Features

The following **required** functionality is completed:

* [x] **A logical component structure in React is used to create the frontend of the app**
* [x] **At least five content creators are displayed on the homepage of the app**
* [x] **Each content creator item includes their name, a link to their channel/page, and a short description of their content**
* [x] **API calls use the async/await design pattern**
* [x] **Clicking on a content creator item takes the user to their details page, which includes their name, URL, and description**
* [x] **Each content creator has their own unique URL**
* [x] **The user can edit a content creator to change their name, URL, or description**
* [x] **The user can delete a content creator**
* [x] **The user can add a new content creator by entering a name, URL, and description, and the new creator is then displayed in the app**

## Optional Features

The following **optional** features are implemented:

* [x] **PicoCSS is used to style HTML elements**
* [x] **The content creator items are displayed in a creative format, like cards instead of a list**
* [x] **An image of each content creator is shown on their content creator card**

## Additional Features

The following **additional** features are implemented:

* [x] Loading states are displayed while creator data is being retrieved
* [x] Error messages are displayed when database operations fail
* [x] A confirmation message is shown before deleting a creator
* [x] Responsive styling is included for smaller screens
* [x] Creator cards display a placeholder when an image is not provided
* [x] Users can cancel Add and Edit actions and navigate back to previous pages
* [x] Users can visit a creator's external social media page from the app
* [x] A dedicated landing page allows users to view all creators or add a new creator

## Video Walkthrough

<img width="1080" height="925" alt="image" src="https://github.com/user-attachments/assets/f4e7a8d5-fb80-4d13-b15c-e82c7ec68360" />
Here's a walkthrough of the implemented required features:

[🎥 Watch the Creatorverse Video Walkthrough](https://drive.google.com/file/d/1HQMGGlRgI7Opjb4ueKfeLQK6O3XLI-xh/view?usp=sharing)

The walkthrough demonstrates:

* Viewing all content creators
* Visiting a creator's external page
* Viewing individual creator details
* Adding a new creator
* Editing an existing creator
* Deleting a creator

Video recorded using the **Windows Snipping Tool**.

## Notes

One of the main challenges while building Creatorverse was connecting the React frontend to Supabase and making sure the database operations worked correctly across all CRUD features. I also had to troubleshoot the connection between the React app and the Supabase `creators` table before the creator data could be displayed correctly.

Another part of the project was organizing the app into reusable components and pages so that viewing, adding, editing, and deleting creators could each have their own functionality while still working together as one application.

The project was also styled beyond the basic requirements with PicoCSS, responsive creator cards, form layouts, loading states, error handling, and navigation between pages.

### Image Credits

The landing page image used in Creatorverse was sourced from [Pinterest](https://i.pinimg.com/736x/2c/71/8d/2c718d3124a66478a06d1c8fcfacd49e.jpg) and is used for educational purposes.

## License

Copyright 2026 Success Idemudia

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at:

http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an **"AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND**, either express or implied. See the License for the specific language governing permissions and limitations under the License.
